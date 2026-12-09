/* claude.ai 전용 기능(claude.use)을 Firebase로 대신하는 연결 파일입니다. 고칠 필요 없어요. */
(function () {
  var V = '11.10.0', B = 'https://www.gstatic.com/firebasejs/' + V + '/';
  var C = window.HY_FIREBASE_CONFIG || {};
  var ADM = (window.HY_ADMIN_EMAILS || []).map(function (e) { return String(e).trim().toLowerCase(); });
  var configured = !!(C.apiKey && C.projectId && !/여기에/.test(C.apiKey + C.projectId));
  var KEY = 'hyEmailForSignIn';

  var ready = !configured ? Promise.reject(new Error('not-configured')) : (async function () {
    var m = await Promise.all([import(B + 'firebase-app.js'), import(B + 'firebase-auth.js'), import(B + 'firebase-firestore.js'), import(B + 'firebase-storage.js')]);
    var A = m[1], F = m[2], S = m[3];
    var app = m[0].initializeApp(C), auth = A.getAuth(app), fdb = F.getFirestore(app), stor = null;
    try { stor = S.getStorage(app); } catch (e) {}
    if (A.isSignInWithEmailLink(auth, location.href)) {
      var em = localStorage.getItem(KEY) || window.prompt('로그인 링크를 받은 이메일 주소를 입력해 주세요.') || '';
      try { await A.signInWithEmailLink(auth, em, location.href); localStorage.removeItem(KEY); } catch (e) { console.warn('email link sign-in failed', e); }
      history.replaceState(null, '', location.pathname + location.hash);
    }
    var user = await new Promise(function (r) { var u = A.onAuthStateChanged(auth, function (x) { u(); r(x); }); });
    if (user) { try { await F.setDoc(F.doc(fdb, 'profiles', user.uid), { email: user.email || '', name: user.displayName || '', at: new Date().toISOString() }, { merge: true }); } catch (e) {} }
    return { A: A, F: F, S: S, auth: auth, fdb: fdb, stor: stor, user: user };
  })();
  ready.catch(function () {});

  function wrapDoc(s) { return { exists: s.exists(), id: s.id, data: function () { return s.data(); }, metadata: { fromCache: s.metadata.fromCache } }; }
  function dbNS(R) {
    var F = R.F, fdb = R.fdb;
    function dref(p) { return F.doc.apply(null, [fdb].concat(p.split('/'))); }
    function cref(p) { return F.collection.apply(null, [fdb].concat(p.split('/'))); }
    return {
      doc: function (p) { var r = dref(p); return {
        get: async function () { return wrapDoc(await F.getDoc(r)); },
        set: function (d) { return F.setDoc(r, d); },
        update: function (d) { return F.updateDoc(r, d); },
        delete: function () { return F.deleteDoc(r); },
        onSnapshot: function (cb, err) { return F.onSnapshot(r, function (s) { cb(wrapDoc(s)); }, err); } }; },
      collection: function (p) { var r = cref(p); return {
        get: async function () { var s = await F.getDocs(r); return { docs: s.docs.map(wrapDoc) }; },
        doc: function (id) { return dbNS(R).doc(p + '/' + id); },
        onSnapshot: function (cb, err) { return F.onSnapshot(r, function (s) { cb({ docs: s.docs.map(wrapDoc), metadata: { fromCache: s.metadata.fromCache } }); }, err); } }; }
    };
  }
  function userNS(R) {
    var u = R.user, isAdm = ADM.indexOf(String(u.email || '').toLowerCase()) >= 0;
    return {
      id: async function () { return u.uid; },
      isOwner: async function () { return isAdm; },
      canEdit: async function () { return isAdm; },
      can: async function () { return true; },
      me: async function () { return { id: u.uid, name: u.displayName || String(u.email || '').split('@')[0], email: u.email || '' }; },
      profiles: async function (ids) { var out = {}; for (var i = 0; i < ids.length; i++) { try { var s = await R.F.getDoc(R.F.doc(R.fdb, 'profiles', ids[i])); out[ids[i]] = s.exists() ? s.data() : null; } catch (e) { out[ids[i]] = null; } } return out; }
    };
  }
  /* 첨부파일: Firestore에 나눠 저장 (Storage/유료 요금제 없이 사용) */
  var CH = 600 * 1024;
  function b64(u8) { var out = '', step = 0x8000; for (var i = 0; i < u8.length; i += step) out += String.fromCharCode.apply(null, u8.subarray(i, i + step)); return btoa(out); }
  function unb64(str) { var bin = atob(str), u8 = new Uint8Array(bin.length); for (var i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i); return u8; }
  function assetsNS(R) {
    var F = R.F, fdb = R.fdb;
    return {
      upload: async function (file) {
        var fid = R.user.uid + '_' + Date.now() + '_' + Math.random().toString(36).slice(2, 8);
        var buf = new Uint8Array(await file.arrayBuffer()), n = Math.ceil(buf.length / CH) || 1;
        var meta = F.doc(fdb, 'files', fid);
        await F.setDoc(meta, { owner: R.user.uid, name: String(file.name || 'file'), type: file.type || 'application/octet-stream', size: file.size, chunks: n, done: false, at: new Date().toISOString() });
        for (var k = 0; k < n; k += 4) {
          var jobs = [];
          for (var q = k; q < Math.min(n, k + 4); q++) jobs.push(F.setDoc(F.doc(fdb, 'files', fid, 'chunks', String(q).padStart(4, '0')), { i: q, d: b64(buf.subarray(q * CH, (q + 1) * CH)) }));
          await Promise.all(jobs);
        }
        await F.updateDoc(meta, { done: true });
        return { id: 'fs:' + fid, sizeBytes: file.size, contentType: file.type };
      }
    };
  }
  window.hyFiles = {
    open: async function (id, name) {
      var R = await ready, F = R.F, fid = String(id).replace(/^fs:/, '');
      var m = await F.getDoc(F.doc(R.fdb, 'files', fid)); if (!m.exists()) throw new Error('not-found');
      var meta = m.data(), cs = await F.getDocs(F.collection(R.fdb, 'files', fid, 'chunks'));
      var parts = cs.docs.map(function (d) { return d.data(); }).sort(function (a, b) { return a.i - b.i; }).map(function (c) { return unb64(c.d); });
      var blob = new Blob(parts, { type: meta.type || 'application/octet-stream' }), url = URL.createObjectURL(blob);
      var a = document.createElement('a'); a.href = url; a.download = name || meta.name || 'file';
      if (/^(application\/pdf|image\/)/.test(meta.type || '')) { a.target = '_blank'; a.removeAttribute('download'); }
      document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(url); }, 60000);
    }
  };

  window.hyAuth = {
    configured: configured,
    signIn: async function (email, pw) { var R = await ready; await R.A.signInWithEmailAndPassword(R.auth, email, pw); location.reload(); },
    signUp: async function (email, pw) { var R = await ready; await R.A.createUserWithEmailAndPassword(R.auth, email, pw); location.reload(); },
    resetPw: async function (email) { var R = await ready; await R.A.sendPasswordResetEmail(R.auth, email); },
    signOut: async function () { var R = await ready; await R.A.signOut(R.auth); location.reload(); }
  };
  window.claude = {
    use: async function (name) {
      var R; try { R = await ready; } catch (e) { return null; }
      if (!R.user) return null;
      if (name === 'db') return dbNS(R);
      if (name === 'user') return userNS(R);
      if (name === 'assets') return assetsNS(R);
      return null;
    }
  };
})();
