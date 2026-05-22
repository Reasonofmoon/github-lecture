# 2~9편 Outline

> 각 편은 풀 작성 *대기 중*. 사용자 검토 후 우선순위 따라 풀 작성 진행.
> 모든 편은 0/1편과 동일한 구조: 영상 시작 멘트 + 4-pack 양식 ("지금 할 일 / Claude에게 부탁할 말 / 잘 됐는지 확인 / 안 되면") + 체크리스트 + 다음 편 안내.

---

## 2편 · 첫 저장소, 첫 commit (3분이면 끝)

**핵심 메시지**: "Git 사용의 90%는 *수정 → commit → push* 세 단계뿐이에요."

**구성** (15분):
- 0:00 — 강사 멘트 + 오늘 만들 것 미리보기 (1분)
- 1:00 — GitHub.com에서 새 repo 만들기 (3분)
  - 이름: `my-first-repo` (또는 본인 선호)
  - Description, Public, **Add a README file** 체크
- 4:00 — GitHub Desktop으로 clone (3분)
  - File → Clone repository → 본인 repo 선택 → Local path 지정 → Clone
  - 비유: "clone = GitHub의 내용을 내 컴퓨터로 복사"
- 7:00 — README.md 수정 (3분)
  - GitHub Desktop의 "Open in Visual Studio Code" (또는 메모장)
  - 텍스트 한 줄 추가: "안녕하세요, 처음 만든 repo입니다!"
- 10:00 — Commit + Push (3분)
  - GitHub Desktop 왼쪽에 변경된 파일 보임
  - "Summary" 칸에 한국어로 메시지: "첫 인사 추가"
  - **Commit to main** 클릭 → **Push origin** 클릭
- 13:00 — GitHub.com에서 확인 (1분)
  - 브라우저 새로고침 → 방금 추가한 문장 보임 + 우측에 commit 시간 표시
- 14:00 — 강사 마무리 + 다음 편 (1분)

**산출물**: 첫 repo 1개, 첫 commit 1개

**핵심 비유**:
- repo = 폴더 + 시간기록
- commit = "이 시점의 사진"
- push = "사진을 클라우드에 백업"

**안 되면 섹션 주요 항목**:
- 한국어 commit message가 깨짐 → GitHub Desktop 설정 → "Use system text editor"
- "main" vs "master" branch 차이 → 동일, 명칭만 다름 (2020년 후 main 표준)

---

## 3편 · 마크다운으로 자기소개 페이지 만들기

**핵심 메시지**: "GitHub username과 같은 이름의 repo는 *특별*해요. 내 프로필에 자동 노출됩니다."

**구성** (15분):
- 0:00 — 강사 멘트: GitHub 프로필의 "히든 메뉴" 소개
- 1:00 — 마크다운 5분 입문 (3분)
  - `# 큰제목`, `## 중간제목`, `**굵게**`, `- 목록`, `[링크](URL)`, ` ```코드``` `
  - 5개만 외우면 90% 가능
- 4:00 — Claude에게 자기소개 README 요청 (5분)
  - 1편 마지막에 적어둔 메모를 Claude에게 줌
  - 프롬프트 예시:
    ```
    아래 내용으로 GitHub 자기소개 README를 만들어주세요.
    마크다운 형식으로, 친근하지만 너무 가볍지 않게.
    이모지는 줄 시작에 1개씩만.

    [메모 내용 붙여넣기]
    ```
  - Claude가 만든 결과 검토
- 9:00 — 특별 repo 만들기 (3분)
  - GitHub.com → 새 repo → **이름이 본인 username과 정확히 동일** (예: `jane-kim-2026`)
  - "We found a special repository!" 메시지 확인
  - GitHub Desktop으로 clone
- 12:00 — README.md에 Claude 결과 붙여넣기 + 커밋 (2분)
  - commit → push
- 14:00 — 프로필 페이지 새로고침 → 자기소개 표시 (1분)

**산출물**: `<username>/<username>` repo + 프로필 페이지에 자기소개

**핵심 비유**:
- 마크다운 = "스타일 자동 적용되는 메모장 문법"
- `<username>/<username>` = "GitHub 프로필의 첫 인상 페이지"

**Claude에게 부탁할 말 (다양화)**:
- "이모지 더 줄여줘"
- "영어로 번역해줘"
- "취업 면접관이 봤을 때 어떤 인상일까?"

---

## 4편 · AI 대화를 .md로 정리하기 (학습 일지 패턴)

**핵심 메시지**: "Claude와 나눈 좋은 대화는 *흘려보내지 말고* commit하세요. 1년 후 내 성장 일기가 됩니다."

**구성** (15분):
- 0:00 — 강사 멘트: "ChatGPT 대화 잃어버린 경험" 공감대
- 1:00 — `learning-log` repo 만들기 (2분)
  - 새 repo `learning-log` 또는 `study-notes`
  - Public 또는 Private (둘 다 OK)
- 3:00 — 폴더 구조 만들기 (3분)
  - `prompts/` 폴더: 좋은 프롬프트 모음
  - `daily/` 폴더: 매일 학습 일지
  - `summaries/` 폴더: 책/강의 정리
  - GitHub Desktop에서는 "Open in VS Code"로 폴더 추가 (또는 메모장으로 빈 파일 생성)
- 6:00 — 첫 일지 작성 (5분)
  - `daily/2026-MM-DD.md` 파일
  - 형식:
    ```markdown
    # 2026년 5월 13일 학습 일지

    ## 오늘 한 일
    - 영어 작문 1편 첨삭 받음
    - Claude에게 토익 문법 5문제 질문

    ## Claude와 나눈 좋은 대화
    > Q: 가정법 과거완료와 혼합 가정법 차이?
    > A: [Claude 답 붙여넣기]

    ## 내일 할 일
    - 위 답을 직접 예문 5개로 만들어보기
    ```
- 11:00 — commit + push (2분)
  - commit message: "2026-05-13 학습 일지 추가"
- 13:00 — 1주일 챌린지 안내 (2분)
  - "7일 연속 commit하면 GitHub 잔디 7개"
  - 잔디 보기: 프로필 페이지 스크롤
  - Streak 유지 동기부여
- 14:00 — 강사 마무리

**산출물**: `learning-log/` repo + 첫 일지 + 7일 챌린지 안내

**핵심 비유**:
- 일지 commit = "오늘의 학습 사진을 시간순으로 앨범에 보관"
- 잔디 = "운동 출석 도장처럼 시각적 동기"

---

## 5편 · Branch와 PR — 왜 굳이 가지를 칠까?

**핵심 메시지**: "혼자 작업해도 PR을 쓰는 이유는 *변경 사항을 한눈에 보고 결정*하는 습관 때문이에요."

**구성** (15분):
- 0:00 — 강사 멘트 + branch 비유 (1분)
  - 책의 *다중 결말*, 게임의 *세이브 슬롯*, 평행우주
- 1:00 — 시나리오 설정 (1분)
  - 3편에서 만든 자기소개 repo (`<username>/<username>`)
  - "자기소개를 v2로 대대적 개편" — 그러나 v1도 보존
- 2:00 — branch 만들기 (3분)
  - GitHub Desktop: Current branch → New branch
  - 이름: `feat/about-me-v2`
  - 브랜치명 컨벤션 짧게 소개 (`feat/`, `fix/`, `docs/`)
- 5:00 — branch에서 자유롭게 수정 (3분)
  - README 일부 다시 작성 (예: 이모지 변경, 새 섹션 추가)
  - Claude에게 "v2 컨셉으로 더 발랄하게" 요청
  - commit → push (이번엔 main이 아닌 branch에 push)
- 8:00 — Pull Request 만들기 (4분)
  - GitHub.com에서 "Compare & pull request" 노란 배너 클릭
  - Title: "자기소개 v2"
  - Body: "v1 대비 변경점: ..." (Claude에게 PR 설명 요청 가능)
  - **Create pull request**
- 12:00 — 본인 PR을 본인이 머지 (2분)
  - "Files changed" 탭에서 diff 보기 (빨강/초록)
  - "Merge pull request" → "Confirm merge"
  - "Delete branch" (한 번 머지된 branch는 정리)
- 14:00 — 강사 마무리: "혼자 작업해도 PR을 쓰는 *진짜 이유*"

**산출물**: 본인 PR 1개 (closed/merged 상태)

**핵심 비유**:
- branch = "다른 우주의 나"
- PR = "두 우주를 한쪽으로 합치자는 제안서"
- merge = "두 우주가 하나로 합쳐짐"

**주의 (PR 머지 방식 선택)**:
- Merge commit / Squash / Rebase 차이를 *영상에서 한 번* 짧게.
- 본 시리즈 default = Merge commit (history 보존, 추적 쉬움)

---

## 6편 · Claude/Copilot에게 코드 리뷰 시키기

**핵심 메시지**: "AI는 *답을 주는 도구*가 아니라 *나를 검토해 주는 친구*입니다."

**구성** (15분):
- 0:00 — 강사 멘트: 리뷰 받으면 똑똑해지는 효과
- 1:00 — 시나리오 (1분)
  - 5편에서 만든 PR이 있다고 가정 (없으면 새 PR 만들기)
- 2:00 — Claude에게 PR diff 리뷰 요청 (5분)
  - PR의 "Files changed" 탭 → 변경 내용 *전체 복사*
  - Claude에게:
    ```
    아래는 제 GitHub PR의 변경 내용입니다.
    초보자 입장에서 검토해주세요:

    1. 글자가 어색한 부분
    2. 정보가 부족하거나 과한 부분
    3. 마크다운 문법 실수
    4. 더 나아질 수 있는 1~2가지 제안

    [diff 붙여넣기]
    ```
  - 받은 답을 PR 코멘트로:
    ```
    > Claude 의견:
    > [복붙]
    ```
- 7:00 — (Copilot 있다면) GitHub Copilot Chat 사용 (5분)
  - PR 페이지 우측 "Copilot" 아이콘 (학생 인증 후 사용 가능)
  - `/review` 또는 자유 텍스트로 요청
  - 결과 받기
- 12:00 — 리뷰 받은 후 1개 항목 수정 (2분)
  - branch에 추가 commit
  - PR 자동 업데이트
- 14:00 — 강사 마무리: "리뷰 = 자기 발전 도구"

**산출물**: PR에 AI 리뷰 코멘트 + 그에 따른 추가 commit

**핵심 비유**:
- AI 리뷰 = "거울에 자기 글을 비춰보기"
- 코멘트 prefix = "이건 Claude 의견이지 내 의견 아님" 명시

**주의**:
- AI 답을 *그대로 머지*하지 말 것 — *내가 동의하는 부분만* 반영
- 한국어 PR에 영어 답이 오면 "한국어로 다시 부탁드려요"

---

## 7편 · Issue로 할 일 관리하기 (나도 PM)

**핵심 메시지**: "Issue는 개발자의 to-do 리스트가 아니라 *내 인생의 학습 계획표*예요."

**구성** (15분):
- 0:00 — 강사 멘트: Issue를 학생이 쓰는 신선한 각도
- 1:00 — Issue 5개 만들기 (5분)
  - 4편에서 만든 `learning-log` repo 또는 새 `study-plan` repo
  - 5개 예시:
    1. "토익 LC 매일 30분 (2개월 챌린지)"
    2. "원서 1권 정리 — Atomic Habits"
    3. "포트폴리오 사이트 만들기" (← 9편 미리 예약)
    4. "졸업 작품 주제 정하기"
    5. "이번 학기 GPA 4.0 도전"
- 6:00 — Label 만들기 (3분)
  - Settings → Labels → New
  - 추천 3개: `priority:high` (빨강), `area:study` (파랑), `status:in-progress` (노랑)
  - 각 Issue에 label 적용
- 9:00 — Project board 만들기 (4분)
  - 프로필 → Projects → New project → Board template
  - 컬럼: To Do / Doing / Done
  - Issue를 드래그해서 컬럼에 배치
- 13:00 — Issue 1개 close (1분)
  - 완료한 Issue 하나 골라 "Close issue"
  - "내가 한 일은 사라지지 않고 *닫힌 Issue 보관소*에 남음"
- 14:00 — 강사 마무리: 학습 PM이 된 자신

**산출물**: 5 Issue + 3 Label + Project board + 1 closed Issue

**핵심 비유**:
- Issue = "포스트잇"
- Label = "색깔 분류"
- Project board = "냉장고에 붙인 to-do 보드"

**보너스**:
- Issue에서 `#1`, `#2` 같은 번호로 다른 Issue 참조 가능
- Issue 본문에 체크박스 `- [ ]` 사용

---

## 8편 · 충돌 났을 때 — 안 무서워요

**핵심 메시지**: "Git은 *절대* 데이터를 잃지 않아요. 충돌은 *위험*이 아니라 *안전 장치*입니다."

**구성** (15분):
- 0:00 — 강사 멘트: 충돌에 대한 두려움 해소
- 1:00 — 의도적 충돌 만들기 (5분)
  - 학습용 repo에서:
    1. main에서 README 1줄 수정 + commit + push
    2. 같은 줄을 새 branch (`fix/typo`)에서 *다르게* 수정 + commit + push
    3. branch → main으로 PR 만들기
  - GitHub에서 "This branch has conflicts that must be resolved" 빨간 메시지 확인
- 6:00 — GitHub.com에서 conflict 해결 (4분)
  - PR 페이지 → "Resolve conflicts" 버튼
  - 충돌 표시:
    ```
    <<<<<<< feat/fix-typo
    내가 새 branch에서 쓴 줄
    =======
    main에 있던 줄
    >>>>>>> main
    ```
  - **Claude에게 부탁할 말**:
    ```
    아래는 Git 충돌 메시지예요. 무슨 뜻인지 한국어로 설명해주시고,
    어떻게 해결하면 좋을지 알려주세요. 둘 다 살리는 게 좋을지, 한쪽만 살릴지.

    [충돌 텍스트 붙여넣기]
    ```
  - 직접 편집 → 마커 줄 (`<<<<<<<`, `=======`, `>>>>>>>`) 모두 제거 → 최종 모습으로
  - "Mark as resolved" → "Commit merge"
- 10:00 — 본인 PR 머지 (2분)
- 12:00 — 강사 멘트: "Git은 *절대* 데이터를 안 잃는다" 재강조 (2분)
  - 둘 다 보존하고 *사람에게* 결정해달라는 의미
  - 옛 버전 보기: 프로필 → 해당 repo → Commits 탭
- 14:00 — 강사 마무리

**산출물**: 의도적 충돌 1회 해결 경험

**핵심 비유**:
- 충돌 = "두 사람이 같은 문장을 다르게 썼을 때 *둘 다 보여주고 선택해 달라*는 Git의 매너"
- conflict marker = "둘 중 무엇이 좋아요?" 라는 질문

**핵심 마음가짐**:
- Git은 데이터 삭제 *불가능*에 가까움 (force-push 같은 destructive 작업 안 함)
- 잘못해도 옛 commit으로 돌아갈 수 있음

---

## 9편 · GitHub Pages로 포트폴리오 공개하기 ★

**핵심 메시지**: "지난 8편 동안 만든 *모든 commit*이 오늘 *공개 URL*이 됩니다."

**구성** (15분):
- 0:00 — 강사 멘트: 졸업작품 미리보기
- 1:00 — Claude에게 포트폴리오 HTML 요청 (5분)
  - 프롬프트:
    ```
    제 학생 포트폴리오 사이트를 한 페이지짜리 HTML로 만들어주세요.

    내용:
    - 이름: 김지수
    - 전공: 영어 교육
    - 학년: 3학년
    - 관심: AI 도구, 학습 자료 제작
    - 프로젝트 3개: [3편 자기소개 repo URL] [4편 learning-log URL] [7편 study-plan URL]
    - 연락처: [이메일]

    스타일 조건:
    - Tailwind CSS CDN 사용 (한 파일에 다 들어가게)
    - 모바일/PC 모두 잘 보이게
    - 색감은 ✅베이지+남색 (한국 학생 톤)
    - 폰트는 Noto Sans KR 사용

    파일명: index.html
    ```
  - 받은 HTML 복사
- 6:00 — 새 repo `portfolio` 만들기 + clone (3분)
  - GitHub.com → 새 repo → `portfolio`
  - GitHub Desktop으로 clone
  - 빈 `index.html` 파일 만들고 Claude HTML 붙여넣기
- 9:00 — commit + push (1분)
  - "포트폴리오 v1"
- 10:00 — GitHub Pages 활성화 (3분)
  - repo의 Settings → Pages
  - "Source": Deploy from a branch
  - "Branch": main → / (root) → Save
  - 1~2분 후 페이지 상단에 URL 표시: `https://<username>.github.io/portfolio`
- 13:00 — URL 작동 확인 + 공유 (1분)
  - 브라우저에서 URL 열기
  - 카톡 / 이력서 / 인스타 프로필에 추가하는 법 안내
- 14:00 — 강사 마무리: 시리즈 종료 + 다음 단계

**산출물**: 공개 사이트 URL 한 개 ★

**핵심 비유**:
- GitHub Pages = "GitHub 안에 *무료 호스팅*"
- URL = "이력서에 들어갈 *한 줄짜리 증명서*"

**주의**:
- Public repo만 무료 Pages (Private은 Pro 필요)
- 첫 활성화는 1~2분 걸림 (404 떠도 조금만 기다리기)
- 사이트 업데이트 = 새 commit + push → 자동 재배포

**시리즈 마무리 멘트**:
> "축하합니다. 9편 전에는 *나만 보는* repo였지만, 이제 *URL 한 줄로 보여주는* 학생이 됐어요. 졸업 후에도 이 9개 repo는 사라지지 않습니다. GitHub은 평생 무료, 평생 보관됩니다. 다음 학기에는 *코딩 실력*을 더하면, 이 9개 위에 진짜 작품을 얹을 수 있을 거예요."

---

## 시리즈 종료 후 학생이 가지게 되는 것

| 자산 | 위치 |
|---|---|
| GitHub 계정 + 학생 인증 | `github.com/<username>` |
| 자기소개 페이지 | `github.com/<username>` 자체가 표시 |
| 학습 일지 + AI 대화 보관 | `learning-log` repo |
| 본인 PR 머지 경험 | `<username>/<username>` repo의 PR 탭 |
| AI 리뷰 받은 PR | 같은 PR에 코멘트 |
| 학습 계획 보드 | Project board |
| 충돌 해결 경험 | 8편 PR |
| **공개 포트폴리오 URL** ★ | `<username>.github.io/portfolio` |

## 후속 시리즈 후보 (제안)

- **시즌 2 — AI와 함께 코딩 시작하기** (HTML/CSS → Claude로 코드 짜기)
- **시즌 2.5 — 영어로 GitHub 쓰기** (외국 오픈소스 기여)
- **시즌 3 — 졸업작품을 한 학기 만에** (full-stack 학생 프로젝트)
