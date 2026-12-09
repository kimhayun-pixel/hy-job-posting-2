# 한양대학교 커리어개발팀 · 채용공고 게시 신청 웹앱

외부 기업·기관이 채용공고 게시를 신청하고, 커리어개발팀이 검토·게시·안내 메일을 관리하는 웹앱입니다.
**Vercel**(웹사이트 주소)과 **Firebase**(로그인·저장·첨부파일)로 운영합니다.

---

## 파일 안내

| 파일 | 역할 | 고쳐야 하나요? |
|---|---|---|
| `index.html` | 웹앱 화면 전체 | 아니요 |
| `firebase-config.js` | Firebase 연결 정보 + 관리자 이메일 | **예 (꼭)** |
| `firebase-adapter.js` | 화면과 Firebase를 이어 주는 파일 | 아니요 |
| `firestore.rules` | 데이터베이스 보안 규칙 (Firebase 콘솔에 붙여 넣기) | 관리자 이메일만 |
| `storage.rules` | 첨부파일 보안 규칙 (Firebase 콘솔에 붙여 넣기) | 관리자 이메일만 |
| `vercel.json` | Vercel 설정 | 아니요 |

---

## 1단계. Firebase 프로젝트 만들기 (약 15분)

1. https://console.firebase.google.com 에 구글 계정으로 들어가 **프로젝트 추가**를 누릅니다.
   이름 예시: `hy-job-posting` → Google 애널리틱스는 꺼도 됩니다.
2. 프로젝트 첫 화면에서 **웹 아이콘(`</>`)** 을 눌러 앱을 등록합니다. (앱 이름 아무거나, Hosting 체크는 하지 않음)
3. 화면에 나오는 `firebaseConfig = { ... }` 값을 복사해 두세요. → 3단계에서 사용합니다.

### 로그인 켜기
4. 왼쪽 메뉴 **Authentication(인증)** → **시작하기** → **로그인 방법** 탭
5. **이메일/비밀번호** 스위치를 켜고 저장합니다. (아래 "이메일 링크" 스위치는 켜지 않아도 됩니다)

### 데이터베이스 켜기
6. 왼쪽 메뉴 **Firestore Database** → **데이터베이스 만들기** → 위치 `asia-northeast3 (서울)` → **프로덕션 모드**
7. **규칙** 탭을 열고 내용을 모두 지운 뒤, 이 폴더의 `firestore.rules` 내용을 붙여 넣고 **게시**합니다.
   (붙여 넣기 전에 `career@hanyang.ac.kr` 부분을 실제 관리자 이메일로 바꾸세요. 여러 명이면 `['a@hanyang.ac.kr', 'b@hanyang.ac.kr']`)

### 첨부파일 저장소 켜기 (첨부파일을 쓸 경우)
8. 첨부파일 저장(Storage)은 Firebase **Blaze(종량제) 요금제**에서만 사용할 수 있습니다. 소규모 사용은 무료 사용량 안에서 처리되는 경우가 많지만, 결제 카드 등록이 필요하므로 학교 행정 절차를 확인하세요.
9. 왼쪽 메뉴 **Storage** → **시작하기** → **규칙** 탭에 `storage.rules` 내용을 붙여 넣고 게시합니다. (관리자 이메일 수정 동일)

> Storage를 켜지 않으면 다른 기능은 모두 작동하고, 첨부파일 버튼만 "올릴 수 없습니다"라고 안내됩니다.

---

## 2단계. GitHub에 올리기

이 폴더의 파일을 GitHub 저장소에 올립니다. (이미 올라가 있다면 건너뛰세요)

- 웹으로 올리기: GitHub에서 새 저장소 만들기 → **Add file → Upload files** → 파일들을 끌어다 놓기 → **Commit changes**

---

## 3단계. 연결 정보 넣기

GitHub 저장소에서 `firebase-config.js` 를 열고 ✏️(연필) 버튼으로 편집합니다.

1. `HY_FIREBASE_CONFIG` 안의 `여기에-...` 부분을 1단계에서 복사한 값으로 바꿉니다.
2. `HY_ADMIN_EMAILS` 에 관리자 페이지를 쓸 이메일을 적습니다. (규칙 파일의 이메일과 같게)
3. **Commit changes** 를 누릅니다.

> 이 값들은 비밀번호가 아니라 '주소' 같은 정보라서 공개 저장소에 있어도 괜찮습니다. 데이터 보호는 1단계의 보안 규칙이 담당합니다.

---

## 4단계. 배포하기

### GitHub Pages를 쓰는 경우 (현재 방식)
이 저장소는 GitHub Pages로 `https://kimhayun-pixel.github.io/hy-job-posting-2/` 에 배포되어 있습니다. 파일을 고치면 1~2분 뒤 자동으로 반영됩니다.
**Firebase → Authentication → 설정 → 승인된 도메인**에 `kimhayun-pixel.github.io` 를 꼭 추가하세요.

### Vercel을 쓰는 경우

1. https://vercel.com 에 **Continue with GitHub** 로 로그인합니다.
2. **Add New… → Project** → 방금 만든 저장소 옆 **Import**
3. Framework Preset은 **Other** 그대로, 다른 설정은 건드리지 말고 **Deploy** 를 누릅니다.
4. 완료되면 `https://프로젝트이름.vercel.app` 주소가 생깁니다.

### 마지막으로 Firebase에 이 주소 등록
5. Firebase 콘솔 → **Authentication → 설정 → 승인된 도메인** → **도메인 추가** → `프로젝트이름.vercel.app` 입력
   (이걸 빼먹으면 로그인이 되지 않습니다)

이후에는 GitHub에서 파일을 고치기만 하면 Vercel이 자동으로 다시 배포합니다.

---

## 5단계. 확인하기

1. 배포 주소에서 **회원가입** 탭 → 이메일·비밀번호(6자 이상) 입력 → 신청서 작성·제출. 다음부터는 **로그인** 탭에서 같은 이메일·비밀번호로 로그인
2. 관리자 이메일로 로그인 → 상단 **관리자 페이지** 탭이 보이는지 확인 → 처리 상태 변경
3. 비밀번호를 잊으면 로그인 화면의 '비밀번호를 잊으셨나요?'로 재설정 메일을 받을 수 있습니다(스팸함 확인).

---

## 알아 두기

- **안내 메일**: 지금은 관리자 페이지의 '📧 보낼 메일 알림'에서 초안을 확인하고 팀 메일로 직접 보내는 방식입니다. 완전 자동 발송은 Firebase의 메일 확장 기능(Blaze 요금제 + 발신용 메일 계정)을 추가로 연결해야 합니다.
- **개인정보**: 기업 담당자의 이름·연락처·이메일을 저장합니다. 정식 운영 전에 학교 정보통신처와 개인정보 처리 기준, 보관 기간, 도메인(예: `career.hanyang.ac.kr`) 연결을 상의하세요.
- **데이터 백업**: Firebase 콘솔 → Firestore에서 데이터를 확인할 수 있으며, 관리자 페이지의 '목록 CSV 복사'로 엑셀 백업도 가능합니다.

---

## (선택) 안내 메일 자동 발송 — EmailJS

1. https://www.emailjs.com 가입 (무료, 월 200통)
2. **Email Services → Add New Service → Gmail → Connect Account** → `job@hanyang.ac.kr` 로그인·권한 허용 → **Create Service** → *Service ID* 복사
3. **Email Templates → Create New Template**
   - Subject: `{{subject}}`
   - Content: `{{message}}`
   - To Email: `{{to_email}}` / From Name: `한양대학교 커리어개발팀` / Reply To: `{{reply_to}}`
   - 저장 후 *Template ID* 복사
4. **Account → General** 에서 *Public Key* 복사
5. `firebase-config.js` 의 `HY_EMAILJS` 에 세 값을 넣고 저장

- 접수 완료 메일은 기업이 제출하는 즉시, 보완 요청·게시 시작·반려 메일은 관리자가 처리 결과를 저장하는 즉시 발송됩니다.
- 마감 D-1·게시 마감 메일은 관리자가 관리자 페이지에 접속할 때 발송됩니다(최근 2일 이내 안내만).
- 발송 실패 시 '보낼 메일 알림'에 남으므로 직접 보낼 수 있습니다.
