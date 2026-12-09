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
  function assetsNS(R) {
    if (!R.stor) return null;
    var S = R.S;
    return {
      upload: async function (file) {
        var safe = String(file.name || 'file').replace(/[^\w.\-가-힣]/g, '_');
        var path = 'uploads/' + R.user.uid + '/' + Date.now() + '_' + safe;
        var ref = S.ref(R.stor, path);
        await S.uploadBytes(ref, file, { contentType: file.type || 'application/octet-stream' });
        return { id: path, url: await S.getDownloadURL(ref), sizeBytes: file.size, contentType: file.type };
      }
    };
  }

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
