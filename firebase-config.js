/* =====================================================================
   ★ 이 파일 하나만 고치면 됩니다 ★
   1) Firebase 콘솔 > 프로젝트 설정 > 내 앱(웹 </>) 에 나오는 firebaseConfig 값을
      아래 HY_FIREBASE_CONFIG 안에 그대로 붙여 넣으세요.
   2) HY_ADMIN_EMAILS 에 관리자 페이지를 쓸 커리어개발팀 이메일을 적으세요.
      (firestore.rules / storage.rules 의 관리자 이메일과 똑같이 맞춰 주세요)
   ===================================================================== */
window.HY_FIREBASE_CONFIG = {
  apiKey: "여기에-apiKey",
  authDomain: "여기에-프로젝트ID.firebaseapp.com",
  projectId: "여기에-프로젝트ID",
  storageBucket: "여기에-프로젝트ID.firebasestorage.app",
  messagingSenderId: "여기에-숫자",
  appId: "여기에-appId"
};

window.HY_ADMIN_EMAILS = [
  "career@hanyang.ac.kr"
];
