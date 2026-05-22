# 9편 · GitHub Pages로 포트폴리오 공개하기 ★

> 15분 · 이번 편이 끝나면 **이력서/SNS에 넣을 수 있는 공개 URL 한 개**를 갖게 됩니다.
>
> 핵심 메시지: "지난 8편 동안 만든 *모든 commit*이 오늘 *공개 URL 한 줄*이 됩니다. 졸업장에 못지않은 자산이에요."

## 영상 시작 멘트 (15초)

> "시리즈의 마지막 편이에요. 오늘 만들 URL은 *평생* 본인 명함이 됩니다. 무료, 광고 없음, GitHub이 제공하는 *호스팅*이에요. 카톡 프로필이든 이력서든 자기소개든 어디든 자랑할 수 있어요."

---

## 9.1 GitHub Pages란? (2분)

### 비유

> "GitHub Pages = GitHub 안에 *무료 호스팅* 기능. 평소엔 commit한 *코드 저장소*가, 설정 한 번에 *진짜 웹사이트*가 돼요. 도메인은 자동: `https://<username>.github.io/<repo>`. 평생 무료. SSL (https)도 자동."

### 한계 (지금 알아두기)

- **정적 사이트만** — HTML / CSS / 자바스크립트. 백엔드 / DB 없음
- **Public repo만 무료** — Private은 학생 인증 후 무료
- **하루 사용량 제한** — 학생 트래픽으론 절대 안 닿음 (100GB/월)

### 학생이 만들 만한 것

- 자기소개 + 포트폴리오 페이지 (오늘 만듦)
- 졸업작품 결과물
- 블로그 (Jekyll/Hugo 같은 정적 생성기로)
- 학과 동아리 페이지

---

## 9.2 Claude에게 포트폴리오 HTML 요청 (5분)

### 지금 할 일 — Claude에게 부탁할 말

```
제 학생 포트폴리오 사이트를 한 페이지짜리 HTML로 만들어 주세요.

## 콘텐츠
- 이름: 김지수
- 전공: 영어 교육
- 학년: 3학년
- 한 줄 소개: "AI 도구로 영어 학습 콘텐츠를 만드는 학생"
- 관심 분야: AI 도구 활용, 학습 자료 제작, 영어 교수법

## 보여줄 프로젝트 3개
1. 자기소개 페이지 — https://github.com/jisoo-kim/jisoo-kim
2. 학습 일지 — https://github.com/jisoo-kim/learning-log
3. 학습 계획 보드 — https://github.com/users/jisoo-kim/projects/1

## 연락처
- 이메일: jisoo@example.com
- GitHub: @jisoo-kim
- 인스타: @jisoo_study

## 스타일 조건
- Tailwind CSS CDN 사용 — 모든 게 *한 파일*에 들어가게
- 모바일 / PC 모두 잘 보이게 (반응형)
- 색감: 베이지 + 남색 (한국 학생 느낌)
- 폰트: Noto Sans KR (Google Fonts CDN)
- 섹션 구성: Hero (이름 + 한 줄 소개) → About → Projects (카드 3개) → Contact

## 출력
- 파일명: index.html
- 한 파일 안에 HTML + 인라인 CSS (Tailwind 클래스) + 필요시 JS
- 추가 파일 없이도 작동
```

### Claude 답 받기

Claude가 보통 200~400줄짜리 `index.html` 코드를 ` ```html ... ``` ` 블록으로 답함.

### 답이 맘에 안 들면

```
좋아요! 다음만 수정해 주세요:
1. Hero 섹션의 글자 크기를 한 단계 키워 주세요
2. Projects 카드의 그림자를 좀 더 진하게
3. 색을 베이지 + 남색이 아니라 흰색 + 진녹색으로 바꿔 주세요
```

또는:

```
디자인이 너무 단조로워요. 좀 더 발랄하게 만들어 주세요.
이모지 1~2개, 그라데이션 배경 1곳, 그리고 hover 효과 살짝.
```

### 잘 됐는지 확인

Claude 답을 *전체* 복사 (` ```html ... ``` ` 안의 내용만 — 시작/끝 백틱 줄 제외).

---

## 9.3 새 repo `portfolio` 만들기 (3분)

### 지금 할 일

1. https://github.com → `+` → New repository
2. **Name**: `portfolio` (또는 `me`, `intro` 등 — 짧게)
3. **Public** ✅
4. **Add a README file** ✅ (있으면 편함)
5. Create repository
6. GitHub Desktop으로 clone

### `index.html` 파일 만들기 + Claude HTML 붙여넣기

1. clone된 폴더 열기 (Explorer / Finder)
2. 빈 파일 새로 만들기 → 이름: `index.html`
3. 메모장 / VS Code로 열기
4. Claude가 만든 HTML 전체 붙여넣기
5. 저장

### 잘 됐는지 확인 (로컬)

`index.html` 파일을 *더블클릭* → 브라우저에서 열림 → 디자인 확인:
- 폰트 적용됨
- 색깔 의도대로
- 모바일 크기로 줄여도 잘 보임 (Chrome F12 → 디바이스 모드)

### 안 되면

| 증상 | 원인 | 해결 |
|---|---|---|
| 빈 페이지 | HTML 닫히지 않음 | Claude에게 "이 HTML 검사해서 오류 알려줘" |
| 폰트 안 보임 | Google Fonts CDN 누락 | `<head>` 안에 ` <link href="https://fonts.googleapis.com/..."> ` 확인 |
| 스타일 깨짐 | Tailwind CDN 누락 | `<head>` 안에 ` <script src="https://cdn.tailwindcss.com"></script> ` 확인 |

---

## 9.4 commit + push (1분)

### 지금 할 일

GitHub Desktop:
- Summary: `포트폴리오 v1`
- Description: "Hero / About / Projects / Contact 섹션 추가"
- Commit to main → Push origin

---

## 9.5 GitHub Pages 활성화 (3분)

### 지금 할 일

1. 브라우저에서 `https://github.com/<username>/portfolio` 접속
2. **Settings** 탭 (오른쪽 위 톱니바퀴 옆)
3. 왼쪽 메뉴 → **Pages**
4. **Source** 섹션:
   - **Deploy from a branch** 선택
   - **Branch**: `main` 드롭다운 → `/ (root)` 폴더
5. **Save**
6. 페이지 상단에 노란 박스: "Your site is being built..."
7. **1~2분 대기**
8. 새로고침 → 초록 박스: "Your site is live at https://<username>.github.io/portfolio"
9. URL 클릭 → 새 탭에서 사이트 열림 ★

### 잘 됐는지 확인

브라우저에서 `https://<username>.github.io/portfolio` 접속:
- Hero 섹션 + 이름 표시
- About / Projects / Contact 섹션 모두 보임
- 모바일에서 (또는 Chrome F12 디바이스 뷰) 잘 보임

### 안 되면

| 증상 | 원인 | 해결 |
|---|---|---|
| 404 — "There isn't a GitHub Pages site here" | 빌드 아직 안 됨 | 5분 대기 후 다시. 또는 *Actions* 탭에서 빌드 로그 확인 |
| 페이지 떠도 스타일 깨짐 | CDN 캐시 | Ctrl/Cmd + Shift + R 강제 새로고침 |
| `index.html` 못 찾음 | 파일이 `/docs/` 같은 다른 폴더 | Pages 설정 → Folder를 `/docs` 로 변경 |

---

## 9.6 URL을 *진짜* 자기 명함으로 (1분)

### 지금 할 일 — *최소 한 곳*에 URL 넣기

| 곳 | 어떻게 |
|---|---|
| **카톡 프로필 — 상태 메시지** | 상단 본인 프로필 → 편집 → 상태메시지에 URL |
| **인스타 바이오** | 프로필 편집 → 웹사이트 칸 → URL |
| **이력서** | "포트폴리오 / GitHub" 줄에 URL |
| **친구에게 자랑 카톡** | "내 포트폴리오 봐줘 → 링크" |

### Claude에게 부탁할 말 (URL 공유 문구)

```
저는 GitHub Pages로 학생 포트폴리오 사이트를 만들었어요.
URL은 https://jisoo-kim.github.io/portfolio 예요.

이걸 다음 3곳에 짧게 한 줄로 넣을 문구를 추천해 주세요:
1. 카톡 상태 메시지 (15자 이내)
2. 인스타 바이오 (1줄)
3. 카톡으로 친구에게 자랑할 때 (2~3줄, 친근하게)
```

---

## 9.7 시리즈 마무리 (1분)

### 강사 마무리 멘트

> "축하합니다 — 시리즈가 끝났어요. 9편 전에는 *나만 보는* repo였지만, 이제 *URL 한 줄로 보여주는* 학생이 됐어요.
>
> 졸업 후에도 이 *9개 repo*는 사라지지 않아요. GitHub은 평생 무료, 평생 보관입니다.
>
> 다음 학기에는 *코딩 실력*을 더하면, 이 9개 위에 진짜 작품을 얹을 수 있을 거예요. HTML/CSS, Python, React 무엇이든 — Git은 이미 *친구*가 됐으니까요.
>
> 마지막으로 한 가지 — 오늘 만든 포트폴리오 URL을 *적어도 한 친구에게 카톡 보내 주세요*. 자랑은 부끄러운 게 아니에요. *나의 학습 기록을 누군가 봐주는 것* 이 다음 학습의 동기가 됩니다."

### 시리즈 종료 시 보유 자산

| 자산 | URL |
|---|---|
| GitHub 프로필 (잔디) | `github.com/<username>` |
| 자기소개 페이지 | `github.com/<username>` (자동) |
| 첫 저장소 | `github.com/<username>/my-first-repo` |
| 학습 일지 + AI 대화 보관 | `github.com/<username>/learning-log` |
| 본인 PR 머지 경험 | `github.com/<username>/<username>/pulls?state=closed` |
| 학습 PM 보드 | `github.com/users/<username>/projects/1` |
| 충돌 해결 경험 | `learning-log` 의 PR history |
| **공개 포트폴리오 사이트 URL** ★ | `<username>.github.io/portfolio` |

### 이번 편 체크리스트

[`../checklist.md`](../checklist.md) 의 "9편" 섹션:

- [ ] 정적 사이트용 새 repo 생성 (또는 자기소개 repo 활용)
- [ ] Claude에게 "한 페이지짜리 포트폴리오 HTML 만들어줘" 요청
- [ ] Settings → Pages → branch 선택 → 활성화
- [ ] `https://<username>.github.io/<repo>` URL 작동 확인
- [ ] 이력서 / SNS / 카톡 프로필에 URL 추가

---

## 다음 단계 — 후속 시리즈 후보

본 시리즈를 끝낸 학생이 *더 깊이 가고 싶을 때*:

| 후속 | 무엇을 배우나 |
|---|---|
| **시즌 2 — AI와 함께 코딩 시작** | HTML/CSS/JS → Claude로 코드 짜기 → 포트폴리오에 *진짜 인터랙티브 작품* 추가 |
| **시즌 2.5 — 영어로 GitHub 쓰기** | 외국 오픈소스 기여 (typo PR부터) — 영어 면접/유학 어필 가능 |
| **시즌 3 — 졸업작품을 한 학기 만에** | Full-stack 학생 프로젝트 (Next.js + Firebase 같은 스택) |
| **시즌 4 — 학생 AI 도구 만들기** | Claude API 사용 → 본인이 직접 *학습용 AI 도구* 만들기 |

### 끝맺음

> "시리즈를 따라 와줘서 고마워요. *9개 repo* 와 *1개 공개 URL* — 이게 여러분의 첫 디지털 자산이에요. 매일 commit 1개씩 — 다른 건 안 해도 그것만 해도 충분해요. 1년 후 본인 잔디 보면 깜짝 놀랄 거예요. 그럼 — 좋은 학습 되세요!"

---

## 시리즈 완주 인증 (선택)

본 시리즈 9편 모두 끝낸 학생은 SNS에 다음 형식으로 인증해도 좋습니다:

```
✅ Git/GitHub × AI 시리즈 9편 완주!

만든 것:
- GitHub 프로필 → github.com/<username>
- 포트폴리오 사이트 → <username>.github.io/portfolio
- 학습 일지 100일 도전 시작

다음 학기엔 진짜 코딩 작품을 얹어볼게요 🌱
```

수고 많으셨습니다 — 끝.
