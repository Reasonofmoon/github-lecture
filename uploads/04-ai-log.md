# 4편 · AI 대화를 .md로 정리하기 (학습 일지 패턴)

> 15분 · 이번 편이 끝나면 *AI와 나눈 대화 + 매일 학습 일지*를 보관하는 repo가 생깁니다.
>
> 핵심 메시지: "Claude와 나눈 좋은 대화는 *흘려보내지 말고* commit하세요. 1년 후 내 성장 일기가 됩니다."

## 영상 시작 멘트 (15초)

> "ChatGPT한테 지난주에 받았던 좋은 답이 있는데 *어디 갔는지* 못 찾은 적 있죠? 오늘 그 문제를 해결합니다. 대화는 *흘러가는* 거지만, GitHub에 commit하면 *시간순으로 영구 보관* 됩니다. 그리고 잔디까지 자동으로 채워져요."

---

## 4.1 새 repo `learning-log` 만들기 (2분)

### 지금 할 일

1. https://github.com → `+` → New repository
2. **Repository name**: `learning-log` (또는 `study-notes`, `daily-study`)
3. **Public** 또는 **Private** (둘 다 OK)
   - 다른 사람한테 *보여줄* 의도가 있으면 Public
   - 일기처럼 *나만* 보고 싶으면 Private (학생 인증 후엔 Private도 무료 Pages)
4. **Add a README file** ✅
5. Create repository
6. GitHub Desktop으로 clone (2편 패턴 그대로)

### 잘 됐는지 확인

GitHub Desktop에서 `learning-log` 가 Current repository로 활성

---

## 4.2 폴더 구조 만들기 (3분)

### 비유

> "폴더 = 책장의 *섹션 라벨*. AI 대화는 `prompts/`, 매일 일지는 `daily/`, 책 정리는 `summaries/`. 분류해 두면 1년 후 *내가 무엇을 했는지* 한눈에 보입니다."

### 지금 할 일

GitHub Desktop의 "Show in Explorer" (또는 "Show in Finder")로 repo 폴더 열기 → 3개 폴더 만들기:

```
learning-log/
├─ README.md          (이미 있음)
├─ prompts/           ← 새로 만들기
├─ daily/             ← 새로 만들기
└─ summaries/         ← 새로 만들기
```

**중요**: Git은 *빈 폴더*를 추적하지 않습니다. 각 폴더에 빈 파일 하나씩 만들어야 commit됨:

```
prompts/.gitkeep      (빈 파일)
daily/.gitkeep        (빈 파일)
summaries/.gitkeep    (빈 파일)
```

> **`.gitkeep`** 은 *관례적인 이름*입니다. Git은 이 파일을 특별 취급하지 않고, 그냥 *폴더가 비어 보이지 않게* 두는 용도. README.md도 같은 효과.

### Claude에게 부탁할 말 (빈 파일 만드는 법 막힐 때)

```
Windows에서 빈 파일 (`.gitkeep`)을 만드는 가장 쉬운 방법은요?
파일 탐색기에서 마우스 클릭으로 가능한 방법으로 알려주세요.
```

(Mac이면 "Mac에서..." 로 바꿔서)

### 잘 됐는지 확인

GitHub Desktop 왼쪽에 "3 changed files":
- `daily/.gitkeep`
- `prompts/.gitkeep`
- `summaries/.gitkeep`

### 안 되면

| 증상 | 원인 | 해결 |
|---|---|---|
| 빈 파일 만들기 어려움 | Windows가 확장자 숨김 | 메모장 새 파일 → "다른 이름으로 저장" → 파일명 `.gitkeep` (따옴표 포함) → 저장 |
| Git이 폴더를 인식 못함 | 진짜 빈 폴더 | `.gitkeep` 또는 아무 파일 1개 필수 |

---

## 4.3 첫 학습 일지 작성 (5분)

### 지금 할 일

1. `daily/` 폴더 안에 새 파일: `2026-MM-DD.md` (오늘 날짜)
   - 예: `2026-05-13.md`
2. 다음 형식으로 작성:

```markdown
# 2026년 5월 13일 학습 일지

## 오늘 한 일

- 토익 LC 30분 (Part 3)
- Claude에게 가정법 과거완료 질문
- GitHub 강의 4편 따라하기

## Claude와 나눈 좋은 대화

> Q: 가정법 과거완료와 혼합 가정법 차이가 뭐예요?

A:
가정법 과거완료는 과거 사실의 반대를 가정할 때 써요.
"If I had studied harder, I would have passed." (과거에 더 공부했더라면, 과거에 합격했을 것)

혼합 가정법은 과거 조건 + 현재 결과:
"If I had studied harder, I would be in a better job now."
(과거에 더 공부했더라면, 지금 더 좋은 직장에 있을 것)

핵심: 결과 시점이 *언제*인지가 차이의 열쇠.

## 내일 할 일

- [ ] 위 답으로 예문 5개 만들기
- [ ] 학원 숙제 (단어 30개)
- [ ] 강의 5편 보기

## 한 줄 회고

오늘은 가정법이 *시점*의 문제라는 걸 확실히 깨달았다.
```

### Claude에게 부탁할 말 (오늘 일지 막힐 때)

ChatGPT/Claude에게:

```
오늘 제가 한 학습 활동은 다음과 같아요:
- 영어 듣기 30분
- 한국사 책 1챕터
- 코딩 강의 따라하기

이걸 깔끔한 마크다운 학습 일지로 정리해 주세요.
형식:
- ## 오늘 한 일 (목록)
- ## 배운 것 한 가지 (회고)
- ## 내일 할 일 (체크박스)
```

### 잘 됐는지 확인

- 파일 저장 후 GitHub Desktop에 변경 표시
- "1 changed file" + 모든 폴더의 `.gitkeep`까지 합쳐 총 4개 변경

---

## 4.4 commit + push (2분)

### 지금 할 일

1. GitHub Desktop Summary: `2026-05-13 학습 일지 + 폴더 구조 초기화`
2. Commit to main → Push origin

### 잘 됐는지 확인

브라우저에서 `https://github.com/<username>/learning-log` 새로고침:
- `daily/`, `prompts/`, `summaries/` 폴더 표시
- `daily/` 클릭 → `2026-05-13.md` 파일 → 마크다운 렌더링된 모습

---

## 4.5 7일 챌린지 (3분)

### 강사 멘트

> "오늘 한 commit이 GitHub 프로필 페이지에 *잔디 1칸* 으로 보입니다. *연속 commit 일수* 가 streak이에요. 7일 연속 commit하면 1주일 streak. 365일이면 1년."

### GitHub 잔디 확인

`https://github.com/<username>` 프로필 페이지 → 아래쪽 스크롤 → **Contributions** 그래프:

```
        Jan  Feb  Mar  Apr  May
Mon     ░░░  ░░░  ░░░  ░░░  ░░▓
Tue     ░░░  ░░░  ░░░  ░░░  ░░░
Wed     ░░░  ░░░  ░░░  ░░░  ░░░
        ...
```

오늘 commit한 1칸이 *초록*으로 채워짐.

### 일주일 챌린지 룰

매일 *최소 1 commit*. 무엇이든 OK:
- 오늘 학습 일지 1줄
- Claude 대화 1개 저장
- README 한 글자 수정

> *7일 연속*이면 *잔디 7칸*. 그 잔디는 *평생* 남습니다.

### Claude에게 부탁할 말 (꾸준함 도와달라)

```
저는 GitHub에서 7일 연속 commit하는 챌린지를 시작해요.
오늘은 1일차. 6일 더 남았어요.

저에게 매일 무엇을 commit할지 *간단한 아이디어* 7개만 추천해 주세요.
주제는 "영어 학습"이고, 매일 5분 안에 만들 수 있는 분량으로요.
```

---

## 4.6 좋은 프롬프트 모으기 (옵션, 미래 가치)

### `prompts/` 폴더 활용법

좋은 답을 얻은 *프롬프트 자체*를 저장. 1개 예시 파일 `prompts/english-correction.md`:

```markdown
# 영어 작문 첨삭 프롬프트

## 용도
영어로 쓴 문장을 자연스럽게 다듬을 때

## 프롬프트
\```
저는 한국 영어 학습자에요 (CEFR B2 수준).
아래 영어 문장을 검토해주세요.

조건:
1. 문법 오류 → 수정
2. 어색한 표현 → 자연스러운 표현으로 (3개 옵션)
3. 그대로 둬도 되는 부분 → "그대로 OK"
4. 한국어로 *왜* 그렇게 바꿔야 하는지 설명

문장: [여기에 영어 문장]
\```

## 언제 만들었나
2026-05-13

## 잘 되는 케이스
- 단문/중문 첨삭
- 일상 회화 영어
```

> 한 달 후 같은 일을 할 때 *이 파일을 다시 열어서 복붙* 만 하면 됩니다.

---

## 4.7 마무리 (1분)

### 강사 멘트

> "오늘부터 *매일 작은 commit 1개*만 해주세요. 학습 일지든, Claude 대화든, 단어 1개든. 7일 후 다시 본 영상으로 돌아와서 *내 잔디 7칸*을 확인하세요. 그게 5편 시작 전 숙제예요."

### 이번 편 체크리스트

[`../checklist.md`](../checklist.md) 의 "4편" 섹션:

- [ ] `prompts/` 폴더 만들기
- [ ] 오늘 ChatGPT/Claude에게 받은 답 1개를 `.md` 파일로 저장
- [ ] `learning-log/2026-MM-DD.md` 형식으로 학습 일지 commit
- [ ] 일주일 일지 5개 쌓기 (영상 후 과제)

다음: [`05-branch-pr.md`](05-branch-pr.md) — Branch와 PR.
