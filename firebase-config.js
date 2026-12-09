/* =====================================================================
   ★ 이 파일 하나만 고치면 됩니다 ★
   1) Firebase 콘솔 > 프로젝트 설정 > 내 앱(웹 </>) 에 나오는 firebaseConfig 값을
      아래 HY_FIREBASE_CONFIG 안에 그대로 붙여 넣으세요.
   2) HY_ADMIN_EMAILS 에 관리자 페이지를 쓸 커리어개발팀 이메일을 적으세요.
      (firestore.rules / storage.rules 의 관리자 이메일과 똑같이 맞춰 주세요)
   ===================================================================== */
window.HY_FIREBASE_CONFIG = {
  apiKey: "AIzaSyCKCV6z-WYEBI_b0GqS1UnLJRiJkJIa-FY",
  authDomain: "hy-job-postiong-1.firebaseapp.com",
  projectId: "hy-job-postiong-1",
  storageBucket: "hy-job-postiong-1.firebasestorage.app",
  messagingSenderId: "629896323097",
  appId: "1:629896323097:web:5daec28ca73e71a5380a88"
};

window.HY_ADMIN_EMAILS = [
  "job@hanyang.ac.kr",
  "kimhayun@hanyang.ac.kr"
];

/* ---------------------------------------------------------------------
   ★ 자동 안내 메일 (EmailJS) — 선택 사항 ★
   EmailJS(https://www.emailjs.com)에서 받은 값 3개를 넣으면
   접수 완료·보완 요청·게시 시작·마감 D-1·게시 마감·반려 메일이 자동 발송됩니다.
   비워 두면 지금처럼 관리자 페이지 '보낼 메일 알림'에서 직접 보내면 됩니다.
   --------------------------------------------------------------------- */
window.HY_EMAILJS = {
  publicKey: "여기에-Public-Key",
  serviceId: "여기에-Service-ID",
  templateId: "여기에-Template-ID",
  replyTo: "job@hanyang.ac.kr"
};
