# 2편 · 첫 저장소, 첫 commit (3분이면 끝)

> 15분 · 이번 편이 끝나면 GitHub에 *내 첫 저장소* + *첫 commit* 1개가 생깁니다.
>
> 핵심 메시지: "Git 사용의 90%는 *수정 → commit → push* 세 단계뿐이에요. 오늘 그 세 단계를 처음 끝까지 갑니다."

## 영상 시작 멘트 (15초)

> "오늘은 *진짜 무언가가 생기는* 첫 편입니다. 3분만에 첫 저장소를 만들고, 3분만에 첫 commit을 만들 거예요. 나머지 9분은 *방금 한 일이 어떤 의미인지* 설명하는 시간입니다. 영상 끝나면 GitHub 페이지를 캡처해서 자랑하셔도 됩니다."

---

## 2.1 GitHub.com에서 새 저장소 만들기 (3분)

### 지금 할 일

1. https://github.com 로그인 상태로 접속
2. 오른쪽 위 **`+` 아이콘** → **New repository**
3. 다음 정보 입력:
   - **Repository name**: `my-first-repo` (또는 본인이 원하는 이름)
   - **Description**: "Git/GitHub 강의 1번째 저장소" (선택)
   - **Public** 선택 (Private도 OK이지만 시리즈 진행상 Public 권장)
   - **Add a README file** ✅ 체크 (중요!)
   - 나머지 옵션은 그대로 둠
4. **Create repository** 클릭

### 잘 됐는지 확인

- 새 페이지로 이동: `https://github.com/<username>/my-first-repo`
- 가운데 큰 박스에 `README.md` 한 줄짜리 내용 보임
- 우측 상단에 "Code" 초록 버튼

### 안 되면

| 증상 | 원인 | 해결 |
|---|---|---|
| "Repository name already exists" | 본인 계정에 같은 이름 있음 | 뒤에 숫자 (`my-first-repo-2`) |
| README가 안 만들어짐 | 체크박스 못 봄 | repo 페이지 → **Add a README file** 링크 클릭해서 추가 |
| 영어 UI가 어려움 | 익숙해질 때까지 | 브라우저 자동 번역 (Chrome: 우클릭 → 한국어로 번역) |

---

## 2.2 GitHub Desktop으로 내 컴퓨터에 가져오기 (clone, 3분)

### 비유

> "clone = GitHub에 올라간 폴더를 *내 컴퓨터로 복사*하는 것. 마치 Google Drive 파일을 다운로드하는 것과 비슷하지만, 이건 *시간 기록까지 같이* 옵니다."

### 지금 할 일

1. GitHub Desktop 실행
2. **File → Clone repository...** (또는 Ctrl/Cmd + Shift + O)
3. 상단 탭에서 **GitHub.com** 선택
4. 목록에서 방금 만든 `my-first-repo` 클릭
5. **Local path**: 본인 컴퓨터에서 저장할 위치 지정
   - 추천: `Documents/GitHub/my-first-repo` (자동 제안되는 경로 OK)
6. **Clone** 클릭

### 잘 됐는지 확인

- GitHub Desktop 메인 화면이 *clone된 repo 화면* 으로 바뀜
- 상단에 "Current repository: my-first-repo"
- 왼쪽 패널에 "No local changes" (변경사항 없음 정상 상태)
- 본인 컴퓨터 파일 탐색기에서 `Documents/GitHub/my-first-repo` 폴더 확인 → `README.md` 파일 존재

### 안 되면

| 증상 | 원인 | 해결 |
|---|---|---|
| repo 목록에 안 보임 | 로그인 안 됨 | GitHub Desktop → File → Options → Accounts → Sign in |
| "Permission denied" | 다른 계정으로 로그인됨 | 계정 확인 + 재로그인 |
| Local path 입력 못 함 | 폴더 권한 | Documents 안에 새 폴더 만들기 |

---

## 2.3 README 수정하기 (3분)

### 지금 할 일

1. GitHub Desktop 화면 가운데 **"Open the repository in your external editor"**
   - 또는 직접 파일 탐색기 → `README.md` 더블클릭 (메모장 / TextEdit으로 열림 OK)
2. 파일 내용은 처음에 다음과 같이 한 줄:
   ```markdown
   # my-first-repo
   ```
3. 아래에 한 줄 추가:
   ```markdown
   # my-first-repo

   안녕하세요, 처음 만든 저장소입니다! 🌱
   ```
4. **저장** (Ctrl/Cmd + S)

### Claude에게 부탁할 말 (편집기 추천 막힐 때)

```
저는 GitHub Desktop을 막 설치한 학생이에요. README.md 파일을 편집하려는데
어떤 프로그램으로 열면 좋을까요? Windows / Mac 둘 다 알려주세요.
무거운 프로그램은 싫고, *처음 쓰는 사람이 헤매지 않을* 것으로요.
```

(Claude는 보통 VS Code 또는 메모장/TextEdit을 추천합니다)

### 잘 됐는지 확인

- GitHub Desktop으로 돌아오기
- 왼쪽 패널에 변경된 파일 빨강/초록색으로 표시
- "1 changed file" 메시지

### 안 되면

| 증상 | 원인 | 해결 |
|---|---|---|
| 파일이 한글 깨짐 | 인코딩 문제 | 메모장 → 다른 이름으로 저장 → 인코딩 UTF-8 선택 |
| GitHub Desktop이 변경 감지 못함 | 저장 안 됨 | Ctrl/Cmd + S 한 번 더 |

---

## 2.4 Commit + Push (3분)

### 비유

> "commit = *이 순간의 사진을 찍는다*.
> push = *그 사진을 GitHub 클라우드에 올린다*."

### 지금 할 일

1. GitHub Desktop 왼쪽 아래 **Summary** 입력칸:
   ```
   첫 인사 추가
   ```
   (한국어 OK. 동사 형태로 쓰는 것 권장: "추가", "수정", "삭제")
2. **Description** 칸 (선택):
   ```
   README에 환영 문구 1줄
   ```
3. **Commit to main** 파란 버튼 클릭
4. 화면 상단에 "Push origin" 버튼 나타남 → 클릭
5. 약 1~3초 후 "Push to origin" 사라짐 = 완료

### 잘 됐는지 확인

브라우저에서 `https://github.com/<username>/my-first-repo` 새로고침:
- README 내용에 방금 추가한 "안녕하세요..." 줄 보임
- README 위 줄에 commit 메시지 ("첫 인사 추가") + "less than a minute ago"
- 우측에 commit 1개 (또는 2개 — 처음 만들 때 자동 commit 포함)

### 안 되면

| 증상 | 원인 | 해결 |
|---|---|---|
| "Push" 버튼이 안 보임 | commit 안 됨 | Summary 입력했는지 확인 → Commit 버튼 다시 |
| Push 후 에러 | 인증 만료 | GitHub Desktop → File → Options → Accounts → Sign out → 다시 Sign in |
| "non-fast-forward" | 다른 곳에서 먼저 push됨 | Pull origin 먼저 → Push |

---

## 2.5 방금 일어난 일 정리 (3분)

### 강사 설명 (영상에서 화면 캡처 보여주며)

```
1. GitHub.com에 새 폴더 (저장소) 만들었음 → "원격"
2. 그 폴더를 내 컴퓨터로 복사했음 → "로컬"
3. 로컬에서 파일 수정 → "변경사항"
4. 변경사항에 *이름표* 붙임 ("첫 인사 추가") → "commit"
5. commit을 원격으로 올림 → "push"
```

### 앞으로 매번 반복할 흐름

> "Git을 쓰는 90%의 시간이 이 순환입니다."

```
[수정] → [Commit] → [Push]
        ↑                ↓
        └─── 다음 작업 ←──┘
```

### "왜 commit message가 중요한가요?"

1년 후 본인이 봤을 때 *무엇이 바뀌었는지* 알기 위해. 예시:

```
나쁜 commit message:    "수정"     "변경"     "asdf"
좋은 commit message:    "첫 인사 추가"    "오타 수정"    "프로필 사진 변경"
```

### "Public vs Private"

- **Public**: 누구나 볼 수 있음. 무료. GitHub Pages 무료.
- **Private**: 본인만. 무료. GitHub Pages는 Pro 필요.

학생 인증 받은 후에는 *Private도 Pages 무료*. 본 시리즈는 *Public 위주*로 진행 (포트폴리오 공개 목적).

---

## 2.6 마무리 (1분)

### 강사 멘트

> "축하합니다. 오늘부터 여러분은 *GitHub 사용자*예요. 매일 commit 한 개씩만 해도 1년이면 365개. 그건 *작은 무언가 365개* 만들었다는 뜻이에요. 다음 편에서는 *GitHub 프로필에 자기소개*를 띄우는 신기한 트릭을 배웁니다."

### 이번 편 체크리스트

[`../checklist.md`](../checklist.md) 의 "2편" 섹션:

- [ ] GitHub.com에서 새 repository 만들기 (`README` 체크)
- [ ] GitHub Desktop으로 본 컴퓨터에 clone
- [ ] `README.md` 수정 → "Commit to main" → "Push origin"
- [ ] 브라우저에서 GitHub 페이지 새로고침 → 변경 확인

### 자랑하기 (선택)

본인 repo URL을 카톡/SNS에 공유:
```
나 처음으로 GitHub 저장소 만들었어요!
https://github.com/<username>/my-first-repo
```

친구에게 보여주면 *진짜 GitHub 사용자가 된 느낌* 이 강해집니다.

다음: [`03-profile-readme.md`](03-profile-readme.md) — 자기소개 페이지.
