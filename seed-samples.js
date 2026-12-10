/* 관리자 화면 확인용 견본 신청 10건 넣기/지우기 (관리자 로그인 시에만 버튼 표시) */
(function () {
  var N = 10;
  var A = function () { return window.hyApp || {}; };
  function toast(t) { A().toast && A().toast(t); }
  function day(off) { var d = new Date(); d.setDate(d.getDate() + off); return d.toISOString().slice(0, 10); }
  function at(off, h) { var d = new Date(); d.setDate(d.getDate() + off); d.setHours(h || 10, 0, 0, 0); return d.toISOString(); }
  function sid(off, k) { return 'HY' + day(off).slice(2).replace(/-/g, '') + '-S' + String(k).padStart(3, '0'); }
  var CDP = '한양대학교 HY-CDP 채용 정보 게시판', HYIN = '한양대학교 포털(HY-in) 공지사항', MAIL = '재학생 안내 메일·문자', DEPT = '관련 학과 전달';

  function base(k, off, o) {
    var id = sid(off, k), c = o.contact;
    var r = {
      id: id, sample: true, createdAt: at(off, 9 + (k % 6)), updatedAt: at(off, 9 + (k % 6)), agreedAt: at(off, 9 + (k % 6)),
      agreePrivacy: true, agreeLaw: true, revised: false,
      orgName: '[견본] ' + o.org, orgType: o.orgType, ceo: o.ceo, bizNo: o.bizNo, industry: o.industry, founded: o.founded,
      employees: o.employees, homepage: 'https://example.com', address: o.address,
      contacts: [{ name: c[0], dept: c[1], pos: c[2], phone1: c[3], phone2: '', email: c[4] }],
      hireType: o.hireType, title: o.title, positions: o.positions || [], empType: o.empType || '', career: o.career || '',
      field: (o.positions || []).map(function (p) { return p.field; }).join(', '),
      headcount: (o.positions || []).map(function (p) { return p.field + ' ' + p.count; }).join(', '),
      workplace: o.workplace || '', salary: o.salary || '', qualification: o.qualification || '', eligible: o.eligible || [],
      detail: '[견본 데이터] ' + o.detail, steps: o.steps || [], process: (o.steps || []).map(function (s) { return s.name + (s.date ? '(' + s.date.replace(/-/g, '.') + ')' : ''); }).join(' → '),
      startDate: day(off), endDate: o.rolling ? '' : day(o.endOff), rolling: !!o.rolling,
      applyMethod: o.applyMethod, applyUrl: o.applyUrl, postMgr: c[1] + ' ' + c[0] + ' ' + c[2], postContact: c[3] + ' / ' + c[4],
      campus: o.campus, channels: o.channels, requestNote: o.requestNote || '',
      r_target: o.r_target || [], i_target: o.i_target || [], attachments: []
    };
    for (var key in (o.extra || {})) r[key] = o.extra[key];
    return r;
  }

  var SAMPLES = [
    { st: 'submitted', poster: true, o: { org: '한빛소프트', orgType: '중소기업', ceo: '이한빛', bizNo: '123-45-67890', industry: '소프트웨어 개발', founded: '2015', employees: '50~299명', address: '서울시 성동구',
      contact: ['홍길동', '인사팀', '과장', '02-1234-5678', 'hong@example.com'], hireType: '일반 채용', title: '2027년 상반기 신입사원 공개채용', empType: '정규직', career: '신입',
      positions: [{ field: '백엔드 개발', count: '2명', type: '정규직' }, { field: '재무회계', count: '1명', type: '정규직' }], workplace: '서울 성동구', salary: '연봉 4,000만원 이상',
      qualification: '4년제 대학 졸업(예정)자\n우대: 정보처리기사 소지자', eligible: ['외국인'], detail: '담당 업무: 사내 서비스 백엔드 개발 및 운영 / 회계 결산\n근무 조건: 주 5일, 09:00~18:00\n복리후생: 4대 보험, 식대 지원',
      steps: [{ name: '서류 전형', date: day(16) }, { name: '코딩 테스트', date: day(24) }, { name: '최종 면접', date: '' }], endOff: 14, applyMethod: '기업 채용 홈페이지', applyUrl: 'https://example.com/recruit',
      campus: '양 캠퍼스', channels: [CDP, MAIL] }, off: -1 },
    { st: 'submitted', form: true, poster: true, o: { org: '에이치와이 모빌리티', orgType: '대기업', ceo: '박모빌', bizNo: '220-81-12345', industry: '자동차 부품 제조', founded: '1998', employees: '1,000명 이상', address: '경기도 화성시',
      contact: ['김채용', '채용팀', '대리', '031-123-4567', 'kim@example.com'], hireType: '추천 채용', title: '2027년 상반기 한양대학교 추천 채용 (연구개발 직군)', empType: '정규직', career: '신입',
      positions: [{ field: '전장 소프트웨어 연구', count: '3명', type: '정규직' }, { field: '기구 설계', count: '2명', type: '정규직' }], workplace: '경기 화성시', salary: '회사 내규에 따름',
      qualification: '학사 이상, 2027년 2월 졸업예정자 또는 2025년 8월 이후 졸업자', eligible: ['대학원생'], detail: '연구개발 직군 학교 추천 채용입니다. 추천자 명단은 커리어개발팀을 통해 일괄 접수합니다.',
      steps: [{ name: '학교 추천', date: day(9) }, { name: '서류 심사', date: '' }, { name: '면접', date: '' }], endOff: 9, applyMethod: '이메일 접수', applyUrl: 'kim@example.com',
      campus: '양 캠퍼스', channels: [CDP, DEPT], requestNote: '관련 학과 교수님께도 전달 부탁드립니다.', r_target: ['졸업예정자', '졸업생'],
      extra: { r_count: '최대 10명', r_deadline: day(9), r_majors: '기계공학부, 전기·생체공학부, 컴퓨터소프트웨어학부', r_criteria: '평점 3.5/4.5 이상, 공인 영어 성적 보유자', r_form: '기업 양식 제공', r_gradY: '2025', r_gradM: '8' } }, off: -2 },
    { st: 'submitted', o: { org: '성수 북카페', orgType: '스타트업', ceo: '정책방', bizNo: '105-22-33445', industry: '식음료·서점', founded: '2021', employees: '5~49명', address: '서울시 성동구',
      contact: ['정책방', '운영팀', '대표', '02-555-1234', 'book@example.com'], hireType: '아르바이트', title: '겨울방학 매장 운영 아르바이트 모집 (주 3일)', empType: '기타', career: '무관',
      positions: [{ field: '매장 운영 보조', count: '2명', type: '기타' }], workplace: '서울 성동구', salary: '시급 12,000원', qualification: '주 3일(화·목·토) 근무 가능자', eligible: ['대학원생', '외국인'],
      detail: '음료 제조 보조, 도서 정리 및 계산 업무', steps: [{ name: '서류 전형', date: '' }, { name: '면접', date: '' }], rolling: true, applyMethod: '이메일 접수', applyUrl: 'book@example.com',
      campus: '서울캠퍼스', channels: [CDP] }, off: 0 },
    { st: 'submitted', o: { org: '한국데이터진흥원', orgType: '공공기관·공기업', ceo: '최공공', bizNo: '201-82-10001', industry: '공공 데이터 서비스', founded: '2009', employees: '300~999명', address: '서울시 중구',
      contact: ['윤공채', '인재경영실', '차장', '02-6000-1234', 'yoon@example.com'], hireType: '일반 채용', title: '2027년 신입 직원 블라인드 공개채용', empType: '정규직', career: '신입',
      positions: [{ field: '데이터 분석', count: '4명', type: '정규직' }, { field: '경영 지원', count: '2명', type: '정규직' }], workplace: '서울 중구', salary: '기관 보수 규정에 따름',
      qualification: '학력·전공 제한 없음(블라인드 채용)', eligible: [], detail: 'NCS 기반 블라인드 채용입니다. 필기전형(NCS 직업기초능력)을 실시합니다.',
      steps: [{ name: '서류 전형', date: day(20) }, { name: 'NCS 필기', date: day(30) }, { name: '면접', date: '' }], endOff: 18, applyMethod: '채용 플랫폼', applyUrl: 'https://example.com/apply',
      campus: '양 캠퍼스', channels: [CDP, HYIN, MAIL] }, off: 0 },
    { st: 'revise', note: '근무 조건(근무 시간·급여)을 공고 본문에 구체적으로 적어 주세요.', o: { org: '바이오넥스트', orgType: '중견기업', ceo: '강바이오', bizNo: '135-86-44556', industry: '바이오·제약', founded: '2010', employees: '300~999명', address: '경기도 성남시',
      contact: ['강연구', '인사팀', '대리', '031-789-1234', 'kang@example.com'], hireType: '인턴', title: '2027년 동계 체험형 인턴 모집', empType: '인턴', career: '신입',
      positions: [{ field: '연구 보조', count: '4명', type: '인턴' }], workplace: '경기 성남시', salary: '추후 안내', qualification: '생명과학·화학 관련 전공 3학년 이상', eligible: ['대학원생'],
      detail: '연구소 실험 보조 및 데이터 정리 업무를 경험하는 체험형 인턴십', steps: [{ name: '서류 전형', date: day(8) }, { name: '면접', date: day(13) }], endOff: 7, applyMethod: '채용 플랫폼', applyUrl: 'https://example.com/intern',
      campus: '양 캠퍼스', channels: [CDP, DEPT], i_target: ['재학생', '졸업생'],
      extra: { i_type: '체험형 인턴', i_start: day(27), i_end: day(73), i_hours: '주 5일, 09:00~18:00', i_convert: '전환 없음', i_convertNote: '' } }, off: -3 },
    { st: 'revise', note: '활동 대상(학년·전공 등)과 활동 혜택을 공고 본문에 추가해 주세요.', o: { org: '청년내일재단', orgType: '비영리·국제기구', ceo: '윤내일', bizNo: '211-82-99887', industry: '청년 지원 사업', founded: '2012', employees: '5~49명', address: '서울시 종로구',
      contact: ['서활동', '홍보팀', '주임', '02-777-8888', 'seo@example.com'], hireType: '기타', title: '청년내일 서포터즈 3기 모집', detail: '활동 기간: 2027년 3월~8월\n활동 내용: 청년 정책 콘텐츠 제작 및 SNS 홍보',
      endOff: 21, applyMethod: '기타', applyUrl: 'https://example.com/supporters', campus: '양 캠퍼스', channels: [CDP, MAIL] }, off: -4 },
    { st: 'posted', poster: true, o: { org: '마루디자인랩', orgType: '스타트업', ceo: '윤마루', bizNo: '214-87-11223', industry: 'UX·브랜드 디자인', founded: '2019', employees: '5~49명', address: '서울시 성동구',
      contact: ['윤마루', '경영지원팀', '팀장', '02-3456-7890', 'maru@example.com'], hireType: '일반 채용', title: '2027년 상반기 UX 디자이너 신입 채용', empType: '정규직', career: '신입',
      positions: [{ field: 'UX 디자인', count: '2명', type: '정규직' }], workplace: '서울 성동구', salary: '연봉 3,800만원 이상', qualification: '학사 이상, 포트폴리오 제출 필수\n우대: 피그마 활용 능숙자', eligible: [],
      detail: '서비스 UX 설계와 화면 디자인을 담당합니다.\n근무 조건: 주 5일, 10:00~19:00', steps: [{ name: '서류·포트폴리오 심사', date: day(15) }, { name: '과제 면접', date: day(28) }], endOff: 13,
      applyMethod: '이메일 접수', applyUrl: 'maru@example.com', campus: '서울캠퍼스', channels: [CDP, HYIN] }, off: -6, pub: { campus: ['서울캠퍼스'], channels: [CDP, HYIN] } },
    { st: 'posted', form: true, o: { org: '스마트물류', orgType: '대기업', ceo: '조물류', bizNo: '104-81-77889', industry: '물류·유통', founded: '2001', employees: '1,000명 이상', address: '서울시 송파구',
      contact: ['임추천', '인재채용팀', '과장', '02-2222-3333', 'lim@example.com'], hireType: '추천 채용', title: '2027년 상반기 한양대학교 추천 채용 (물류 IT 직군)', empType: '정규직', career: '신입',
      positions: [{ field: '물류 시스템 개발', count: '3명', type: '정규직' }], workplace: '서울 송파구', salary: '회사 내규에 따름', qualification: '2027년 2월 졸업예정자', eligible: [],
      detail: '물류 IT 직군 학교 추천 채용입니다.', steps: [{ name: '학교 추천', date: day(5) }, { name: '면접', date: '' }], endOff: 5, applyMethod: '이메일 접수', applyUrl: 'lim@example.com',
      campus: '양 캠퍼스', channels: [CDP, DEPT, MAIL], r_target: ['졸업예정자'],
      extra: { r_count: '최대 6명', r_deadline: day(5), r_majors: '산업공학과, 컴퓨터소프트웨어학부', r_criteria: '평점 3.3/4.5 이상', r_form: '기업 양식 제공' } }, off: -8, pub: { campus: ['서울캠퍼스', 'ERICA캠퍼스'], channels: [CDP, DEPT] } },
    { st: 'closed', o: { org: '그린에너지솔루션', orgType: '중견기업', ceo: '한태양', bizNo: '314-86-55667', industry: '신재생에너지', founded: '2008', employees: '300~999명', address: '경기도 안산시',
      contact: ['오인턴', '인재개발팀', '과장', '031-400-1234', 'oh@example.com'], hireType: '인턴', title: '2027년 동계 채용연계형 인턴 모집', empType: '인턴', career: '신입',
      positions: [{ field: '태양광 설비 운영', count: '3명', type: '인턴' }, { field: '사업 기획', count: '1명', type: '인턴' }], workplace: '경기 안산시', salary: '월 230만원', qualification: '2027년 2월 졸업예정자 또는 기졸업자', eligible: [],
      detail: '신재생에너지 사업 현장 운영 및 기획 업무를 경험하는 채용연계형 인턴십', steps: [{ name: '서류 전형', date: day(-3) }, { name: '면접', date: day(4) }], endOff: -2,
      applyMethod: '채용 플랫폼', applyUrl: 'https://example.com/intern', campus: 'ERICA캠퍼스', channels: [CDP, DEPT], i_target: ['졸업예정자', '졸업생'],
      extra: { i_type: '채용연계형 인턴', i_start: day(26), i_end: day(80), i_hours: '주 5일, 09:00~18:00', i_convert: '전환 가능', i_convertNote: '인턴 평가 후 최종 면접을 거쳐 정규직 전환' } }, off: -14, pub: { campus: ['ERICA캠퍼스'], channels: [CDP, DEPT] } },
    { st: 'rejected', note: '지원자에게 교육비 납부를 요구하는 조건이 있어 게시 기준에 맞지 않습니다.', o: { org: '퀵마케팅', orgType: '기타', ceo: '나영업', bizNo: '119-11-22334', industry: '광고 대행', founded: '2023', employees: '5명 미만', address: '서울시 강남구',
      contact: ['나영업', '영업팀', '대표', '010-0000-1234', 'sales@example.com'], hireType: '아르바이트', title: '고수익 홍보 아르바이트 (재택 가능)', empType: '기타', career: '무관',
      positions: [{ field: '홍보 마케팅', count: '00명', type: '기타' }], workplace: '재택', salary: '실적에 따라 지급', qualification: '누구나 가능', eligible: [],
      detail: '교육 이수 후 활동 가능(교육비 별도)', steps: [], rolling: true, applyMethod: '기타', applyUrl: 'https://example.com', campus: '양 캠퍼스', channels: [CDP, HYIN, MAIL] }, off: -5 }
  ];

  async function fileFrom(path, name, type) {
    try { var b = await (await fetch(path)).blob(); var f = new File([b], name, { type: type }); var ns = window.claude && await window.claude.use('assets'); if (!ns) return null;
      var r = await ns.upload(f); return { id: r.id, name: name, size: b.size, type: type }; } catch (e) { console.warn('sample file', e); return null; }
  }

  async function seed(btn) {
    btn.disabled = true; btn.textContent = '넣는 중…';
    try {
      var poster = await fileFrom('docs/samples/sample-poster.png', '[견본] 채용 홍보 포스터.png', 'image/png');
      var form = await fileFrom('docs/samples/sample-recommendation-form.pdf', '[견본] 학교 추천서 양식.pdf', 'application/pdf');
      for (var i = 0; i < SAMPLES.length; i++) {
        var S = SAMPLES[i], k = i + 1, rec = base(k, S.off, S.o), u = 'sample-' + String(k).padStart(2, '0');
        if (S.poster && poster) rec.attachments = [poster];
        if (S.form && form) rec.r_formFiles = [form];
        await A().db.doc('apps/' + u).set({ items: (function () { var o = {}; o[rec.id] = rec; return o; })(), updatedAt: rec.updatedAt });
        if (S.st !== 'submitted') {
          var hist = [], t1 = at(S.off + 1, 11);
          if (S.st === 'posted' || S.st === 'closed') hist.push({ status: 'posted', at: t1, note: '' });
          if (S.st === 'closed') hist.push({ status: 'closed', at: at(S.o.endOff + 1, 9), note: '' });
          if (S.st === 'revise' || S.st === 'rejected') hist.push({ status: S.st, at: t1, note: S.note });
          var last = hist[hist.length - 1], item = { status: S.st, note: last.note, at: last.at, hist: hist };
          if (S.pub) item.pub = { campus: S.pub.campus, channels: S.pub.channels, at: t1 };
          var it = {}; it[rec.id] = item; await A().db.doc('reviews/' + u).set({ items: it });
        }
      }
      toast('🧪 견본 신청 10건을 넣었어요.');
    } catch (e) { console.error(e); toast('견본을 넣지 못했어요. Firestore 규칙과 관리자 로그인을 확인해 주세요.'); }
    btn.disabled = false; btn.textContent = '🧪 견본 신청 10건 넣기';
  }

  async function wipe(btn) {
    btn.disabled = true;
    try { for (var k = 1; k <= N; k++) { var u = 'sample-' + String(k).padStart(2, '0'); await A().db.doc('apps/' + u).delete(); await A().db.doc('reviews/' + u).delete(); }
      toast('견본 신청을 모두 지웠어요.'); } catch (e) { toast('지우지 못했어요.'); }
    btn.disabled = false; btn.textContent = '견본 지우기'; btn.dataset.arm = '';
  }

  function mount() {
    if (!window.hyAuth || document.getElementById('seedBox')) return;
    var head = document.querySelector('#v-admin .head'); if (!head) return;
    var box = document.createElement('div'); box.id = 'seedBox'; box.className = 'seedbox';
    box.innerHTML = '<button type="button" class="btn sm" id="seedBtn">🧪 견본 신청 10건 넣기</button><button type="button" class="btn sm" id="seedDel">견본 지우기</button>';
    var csv = document.getElementById('csvBtn'); (csv ? csv.parentNode : head).insertBefore(box, csv || null);
    document.getElementById('seedBtn').addEventListener('click', function () { if (!A().staff || !A().db) { toast('관리자 계정으로 로그인해 주세요.'); return; } seed(this); });
    document.getElementById('seedDel').addEventListener('click', function () { if (!A().staff || !A().db) return;
      if (this.dataset.arm !== '1') { this.dataset.arm = '1'; this.textContent = '한 번 더 누르면 삭제'; var b = this; setTimeout(function () { if (b.dataset.arm === '1') { b.dataset.arm = ''; b.textContent = '견본 지우기'; } }, 4000); return; }
      wipe(this); });
  }
  var st = document.createElement('style');
  st.textContent = '.seedbox{display:flex;gap:6px;flex-wrap:wrap;margin-left:auto;margin-right:8px}.seedbox .btn{background:#fff8e6;border-color:#f2d58a;color:#8a5a00}';
  document.head.appendChild(st);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount); else mount();
})();
