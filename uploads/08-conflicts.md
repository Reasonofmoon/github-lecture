# 8편 · 충돌 났을 때 — 안 무서워요

> 15분 · 이번 편이 끝나면 *일부러 충돌을 만들고 해결*한 경험이 생깁니다 — 충돌에 대한 두려움이 영구히 사라집니다.
>
> 핵심 메시지: "Git은 *절대* 데이터를 잃지 않아요. 충돌은 *위험*이 아니라 *안전 장치*입니다."

## 영상 시작 멘트 (15초)

> "오늘은 *대부분의 Git 초보자가 가장 무서워하는* 일을 *일부러* 합니다. 충돌(conflict)이에요. 두려운 메시지 같지만 알고 나면 *Git이 데이터를 지키려고 보내는 안전 신호*라는 걸 알게 돼요. 오늘 한 번 만들고 풀어보면 평생 안 무섭게 됩니다."

---

## 8.1 충돌이란 무엇인가? (3분)

### 비유

> "친구 둘과 같은 문장을 다르게 고치는 상황을 상상해 보세요.
>
> 원본: '나는 학교에 갔다.'
> 친구 A의 수정: '나는 *어제* 학교에 갔다.'
> 친구 B의 수정: '나는 학교에 *걸어서* 갔다.'
>
> 둘 다 같은 문장을 *다르게* 고쳤어요. 합칠 때 — 어느 쪽을 써야 할까요? 아니면 둘 다? 이걸 *Git이 자동으로 결정할 수 없다* — 그래서 *사람에게 물어보는 것*. 이게 충돌입니다."

### 핵심 마음가짐

| 흔한 두려움 | 진실 |
|---|---|
| "충돌 나면 데이터 잃는 거 아니에요?" | 절대 아님. **둘 다 보존** 후 사람에게 결정 요청 |
| "되돌릴 수 없잖아요" | 모든 commit은 *영구 보존*. 충돌 해결도 *새 commit*. 잘못해도 옛 commit으로 돌아감 |
| "이상한 기호가 무서워요" | `<<<<<<<`, `=======`, `>>>>>>>` — Git이 둘 다 *보여주는* 방식. 무서워할 이유 X |
| "내가 망쳐서 PR 못 닫게 되나요?" | PR을 *Close without merge* 도 안전 옵션. 또는 새 PR. 데이터 손실 0% |

---

## 8.2 일부러 충돌 만들기 (5분)

### 시나리오

학습용 repo (`learning-log` 또는 다른 본인 repo) 사용. README에서 *같은 줄을 서로 다르게* 수정해서 충돌 발생시키기.

### 1단계 — main에서 변경 + push

1. GitHub Desktop → Current branch: `main`
2. README.md 열기 → 1줄 추가:
   ```markdown
   ## 좋아하는 책
   - 어린 왕자
   ```
3. commit + push:
   - Summary: `좋아하는 책 추가 (main)`

### 2단계 — 새 branch에서 *같은 줄* 다르게 변경 + push

1. GitHub Desktop → Current branch → New branch: `fix/favorite-book`
2. README.md 열기 → 방금 추가한 줄을 *다르게* 수정:
   ```markdown
   ## 좋아하는 책
   - Atomic Habits
   ```
3. commit + push:
   - Summary: `좋아하는 책을 Atomic Habits로 변경`
4. Publish branch

### 3단계 — PR 만들기

1. GitHub.com → "Compare & pull request" 노란 배너
2. Title: `좋아하는 책 수정`
3. **Create pull request**

### 4단계 — 충돌 확인

PR 페이지 하단:

```
This branch has conflicts that must be resolved
```

빨간 박스 표시. 정상 신호. *Git이 둘 다 살리고 사람에게 결정해 달라*는 의미.

### Claude에게 부탁할 말 (충돌 메시지 무서울 때)

```
GitHub PR 페이지에서 "This branch has conflicts that must be resolved"
라는 빨간 메시지를 받았어요. 무슨 뜻이에요?

저는 main의 README와 새 branch의 README에서 *같은 줄*을 *다르게* 수정했어요.
어떻게 해결해야 하는지 *초보자에게 한국어로* 단계별로 알려주세요.

GitHub Desktop이나 GitHub.com 웹 UI 중 *어느 쪽이 쉬운지* 도 알려주세요.
```

---

## 8.3 GitHub.com에서 충돌 해결 (5분)

### 1단계 — Resolve conflicts 화면 열기

PR 페이지 빨간 박스 옆 **Resolve conflicts** 버튼 클릭.

### 2단계 — 충돌 마커 보기

화면에 다음과 같은 내용 표시:

```
## 좋아하는 책
<<<<<<< fix/favorite-book
- Atomic Habits
=======
- 어린 왕자
>>>>>>> main
```

### 마커 해석

| 마커 | 의미 |
|---|---|
| `<<<<<<< fix/favorite-book` | 여기부터 **내 branch (fix/favorite-book)** 내용 |
| `=======` | 구분선 |
| `>>>>>>> main` | 여기까지 **main** 내용 |

### 3단계 — 결정 + 직접 편집

**선택지 A**: branch 쪽만 살리기
```markdown
## 좋아하는 책
- Atomic Habits
```

**선택지 B**: main 쪽만 살리기
```markdown
## 좋아하는 책
- 어린 왕자
```

**선택지 C** (가장 흔한 학생 선택 — 둘 다 살리기):
```markdown
## 좋아하는 책
- Atomic Habits
- 어린 왕자
```

> 핵심: `<<<<<<<`, `=======`, `>>>>>>>` **세 줄을 모두 제거**해야 합니다. 안 지우면 다음 단계 진행 못 함.

### Claude에게 부탁할 말 (편집 막힐 때)

```
저는 GitHub 충돌 해결 화면에 있어요. 화면에 다음이 보여요:

<<<<<<< fix/favorite-book
- Atomic Habits
=======
- 어린 왕자
>>>>>>> main

저는 *둘 다 살리고* 싶어요. 어떻게 편집하면 되나요?
*마커 줄들*은 다 지워야 하나요?
```

### 4단계 — Mark as resolved → Commit merge

1. 마커 없는 깨끗한 상태 확인 후 우측 위 **Mark as resolved** 클릭
2. 화면 가운데 **Commit merge** 클릭
   - Commit message 자동:
     ```
     Merge branch 'main' into fix/favorite-book
     ```

### 잘 됐는지 확인

PR 페이지로 자동 복귀. 빨간 박스 사라지고 **Merge pull request** 초록 버튼 활성화.

---

## 8.4 PR 머지 + 정리 (1분)

### 지금 할 일

1. **Merge pull request** → Confirm merge
2. **Delete branch** (정리)
3. GitHub Desktop → Current branch → main → Fetch origin → Pull origin (최신 main 동기화)

### 잘 됐는지 확인

main의 README에 *둘 다 살린 내용*:
```markdown
## 좋아하는 책
- Atomic Habits
- 어린 왕자
```

---

## 8.5 "Git은 절대 데이터를 잃지 않는다" 재확인 (1분)

### 옛 버전 보기

1. repo 페이지 → 상단 메뉴 **Commits**
2. commit history 보임:
   - `Merge branch 'main' into fix/favorite-book`
   - `좋아하는 책을 Atomic Habits로 변경`
   - `좋아하는 책 추가 (main)`
   - ...
3. *옛 commit 클릭* → 해당 시점의 *전체 파일 상태* 보기 가능
4. URL 복사 → 누구에게나 *그 시점의 파일* 공유 가능

### 비유

> "Git은 *모든 시점의 사진*을 영구 보관합니다. 충돌 해결도 *그 시점의 사진 1장 더 추가*하는 것뿐. *옛 사진은 사라지지 않아요*."

---

## 8.6 마무리 (1분)

### 강사 멘트

> "축하해요. *충돌을 만들고 해결*한 거예요. 이건 *개발자 인생*에서도 반복되는 일인데, 학생 때 한 번 경험했으니까 *다음에 진짜 협업할 때* 당황 안 합니다. Git은 데이터를 *잃지 않아요*. 잘못해도 옛 commit 으로 돌아갈 수 있어요. 이 자신감 챙기고 다음 편 — *시리즈의 마지막* — 으로 가요. *공개 포트폴리오 사이트* 만들 거예요."

### 충돌 해결의 *4가지 마음가짐*

1. **데이터 손실 0%** — Git은 둘 다 보존함
2. **마커 줄은 *반드시* 제거** — `<<<<<<<`, `=======`, `>>>>>>>` 세 줄 삭제
3. **결정은 사람의 일** — Git이 자동으로 못 하니까 *물어보는 것*
4. **모르면 Claude** — 한국어로 충돌 텍스트 복붙하면 *왜 났고 어떻게 해결*인지 다 설명

### 이번 편 체크리스트

[`../checklist.md`](../checklist.md) 의 "8편" 섹션:

- [ ] 의도적으로 충돌 만들기 (다른 branch에서 같은 줄 수정)
- [ ] GitHub Desktop의 conflict UI 화면 확인
- [ ] Claude에게 conflict 텍스트 복붙 → 해결 도움 받기
- [ ] resolve → commit → push

다음: [`09-portfolio-pages.md`](09-portfolio-pages.md) — GitHub Pages로 포트폴리오 공개. **시리즈의 마지막**.
