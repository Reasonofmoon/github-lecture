# 5편 · Branch와 PR — 왜 굳이 가지를 칠까?

> 15분 · 이번 편이 끝나면 *본인이 만든 PR을 본인이 머지*한 경험이 생깁니다 — 협업 워크플로의 핵심을 *혼자* 체험.
>
> 핵심 메시지: "혼자 작업해도 PR을 쓰는 이유는 *변경 사항을 한눈에 보고 결정*하는 습관 때문이에요."

## 영상 시작 멘트 (15초)

> "오늘은 *Git의 진짜 무기*를 배웁니다. **Branch**예요. 책의 *다중 결말*, 게임의 *세이브 슬롯* 같은 것. 무엇을 잘못해도 *원본은 안전*하게 두는 마법. 그리고 그걸 잘 정리해서 합치는 게 **Pull Request**예요."

---

## 5.1 Branch는 무엇인가? (3분)

### 비유

> "지금 main이라는 *기본 줄기*가 있어요. 이게 *완성된 책의 줄거리*예요.
> 새 시도를 하고 싶을 때 — 잘 될지 모를 때 — *가지(branch)*를 쳐서 *그쪽에서만* 글을 쓰는 거예요.
> 잘 됐으면 줄기와 합치고 (merge), 별로면 가지를 자르면 (delete) 끝."

```
main:    A───B───C────────────E───
                      \      /
                       \    /
feat/v2:                D──D'─D''   (가지에서만 작업)
```

### 학생 시나리오 (오늘 영상)

3편에서 만든 자기소개 repo (`<username>/<username>`). 지금 좋은 v1이 있죠.

**오늘 미션**: "자기소개를 *v2로 대대적 개편*" — 그러나 *v1도 보존*하고 비교하기.

> v1을 안 지우고도 v2를 시도하는 방법 = branch.

---

## 5.2 새 branch 만들기 (3분)

### 지금 할 일

1. GitHub Desktop 실행
2. Current repository 드롭다운 → `<username>/<username>` 선택
3. Current branch (보통 `main`) 드롭다운 클릭
4. **New branch** 버튼
5. Name: `feat/about-me-v2`
6. Based on: `main` (기본값 OK)
7. **Create branch**

### Branch 이름 컨벤션 (30초 설명)

| 접두사 | 의미 | 예시 |
|---|---|---|
| `feat/` | 새 기능 | `feat/dark-mode` |
| `fix/` | 버그 수정 | `fix/typo` |
| `docs/` | 문서만 변경 | `docs/readme-translation` |

> 정해진 규칙은 아니지만 *팀 작업할 때 알아보기 쉬워서* 관례적으로 사용.

### 잘 됐는지 확인

- GitHub Desktop Current branch 표시: `feat/about-me-v2`
- 변경사항 없음 (방금 만든 새 branch, 아직 commit 없음)

### 안 되면

| 증상 | 원인 | 해결 |
|---|---|---|
| New branch 메뉴 못 찾음 | UI 버전 차이 | 키보드 단축키: Ctrl/Cmd + Shift + N |
| Branch 이름에 한글 | 일부 시스템 충돌 | 영문 권장 (`feat/about-me-v2`) |

---

## 5.3 Branch에서 자유롭게 수정 (3분)

### 지금 할 일

1. README.md 열기 (메모장 또는 VS Code)
2. 자유롭게 v2로 개편 — *원본 v1은 어차피 main에 안전하니까 부담 없이*:
   - 새 섹션 추가 (예: "내가 듣는 음악", "추천 책 3권")
   - 톤 변경 (더 친근하게? 더 전문가스럽게?)
   - 새 이모지 추가
   - 사진 추가 (이미지 URL이 있다면)

### Claude에게 부탁할 말 (v2 컨셉 막힐 때)

```
저는 GitHub 자기소개 README v2를 만들고 있어요.
현재 v1은 다음과 같아요:

[v1 README 내용 붙여넣기]

이걸 다음 방향으로 v2를 만들어 주세요:
- 좀 더 *학습 중인 인간*으로 보이게 ("지금 도전하는 것" 섹션 추가)
- 친근하지만 전문성도 살리고
- "최근 배운 것 한 가지" 같은 동적 섹션

새 버전을 통째로 마크다운으로 주세요.
```

### 커밋 + Push

1. GitHub Desktop으로 돌아가기
2. Summary: `자기소개 v2 — 학습 섹션 추가`
3. Description (선택): "v1과 비교: 새 섹션 2개 추가, 톤 더 친근"
4. **Commit to feat/about-me-v2** (자동으로 현재 branch에 commit)
5. **Publish branch** (이번엔 새 branch이므로 첫 push)

### 잘 됐는지 확인

- 화면 상단에 "Create Pull Request" 버튼 등장

---

## 5.4 Pull Request 만들기 (4분)

### PR이 뭔가요?

> **Pull Request (PR) = "내 branch의 변경을 main에 합치자고 *공식 제안*"**
>
> 단순히 *합치는 행위*가 아니라 *제안서*입니다. 무엇이 어떻게 바뀌었는지 다른 사람 (혹은 미래의 나)이 한눈에 볼 수 있도록.

### 지금 할 일

1. GitHub Desktop의 "Create Pull Request" 버튼 클릭
   - 또는 브라우저에서 GitHub repo 페이지 → 노란 배너 "Compare & pull request"
2. PR 작성 페이지:
   - **Title**: `자기소개 v2` (기본 채워짐 — 본인 commit message)
   - **Body**:
     ```markdown
     ## 변경점

     - 새 섹션 "지금 도전하는 것" 추가
     - 톤을 더 친근하게 변경
     - 이모지 1개 추가

     ## 왜?

     v1은 너무 정적이었음. 동적인 학습 흐름을 보여주고 싶음.

     ## TODO

     - [x] 새 섹션 추가
     - [x] 톤 검토
     - [ ] 친구 1명에게 보여주고 피드백 받기 (이건 시리즈 외)
     ```
3. **Create pull request** 초록 버튼

### Claude에게 부탁할 말 (PR 본문 막힐 때)

```
저는 GitHub Pull Request의 본문을 쓰고 있어요.
변경 내용은 다음과 같아요:

[변경 내용 요약]

PR 본문을 마크다운으로 작성해주세요. 구조:
- ## 무엇을 (변경점)
- ## 왜 (이유)
- ## 어떻게 확인 (테스트 방법)

너무 길지 않게, 5~10줄.
```

### 잘 됐는지 확인

- PR 페이지 URL: `https://github.com/<user>/<user>/pull/1`
- 상단에 **녹색 "Open"** 배지
- "Files changed" 탭에 빨강/초록 diff 표시

### 안 되면

| 증상 | 원인 | 해결 |
|---|---|---|
| "There isn't anything to compare" | branch에 commit 없음 | branch에서 commit + push 다시 |
| PR이 안 만들어짐 | branch가 push 안 됨 | GitHub Desktop → Push origin |

---

## 5.5 본인 PR을 본인이 머지 (2분)

### 지금 할 일

1. PR 페이지 하단으로 스크롤
2. **Merge pull request** 초록 버튼 클릭
3. 드롭다운 화살표 → 3가지 옵션 보임 (영상에서 한 번 설명):
   - **Create a merge commit** (권장 default) — 모든 commit 보존 + merge 표시
   - **Squash and merge** — 모든 commit을 *1개로 합쳐* main에 추가
   - **Rebase and merge** — commit들을 일렬로 main에 추가
4. 우선 **Create a merge commit** 선택
5. **Confirm merge** 클릭

### 잘 됐는지 확인

- PR 페이지 상단 배지: **녹색 "Open"** → **보라색 "Merged"** 로 변경
- "Pull request successfully merged and closed" 메시지
- **Delete branch** 버튼 등장

### Branch 정리

머지 끝난 branch는 정리:

1. GitHub.com에서 **Delete branch** 클릭
2. GitHub Desktop에서:
   - Current branch → `main` 선택
   - 메뉴 Branch → Delete... → `feat/about-me-v2` 삭제

> Branch는 일회용 도구. 머지 끝나면 *지워도 안전*합니다 (commit은 main에 합쳐졌으므로 영구 보존).

---

## 5.6 정리 — 왜 *혼자도* PR을 쓰나? (1분)

### 강사 멘트

> "혼자 작업할 때도 PR을 쓰는 *진짜 이유*는요:
>
> 1. **변경 사항이 한눈에 보임** — diff가 빨강/초록으로 표시되니까 *무엇을 했는지* 즉시 보임
> 2. **PR 본문이 곧 일기** — 미래의 내가 1년 후 봤을 때 *왜* 그렇게 했는지 알 수 있음
> 3. **다른 사람에게 보여줄 때** — '여기 PR 좀 봐주세요' 한 줄로 끝
> 4. **AI 리뷰의 시작점** — 다음 편(6편)에서 *PR을 Claude에게 리뷰 부탁*할 거예요
>
> 그래서 본인 코드/자료라도 *직접 main에 push*보다 *PR을 거쳐서* 하는 습관이 좋아요."

### 이번 편 체크리스트

[`../checklist.md`](../checklist.md) 의 "5편" 섹션:

- [ ] GitHub Desktop에서 새 branch 만들기 (`feat/about-me-v2`)
- [ ] branch에서 변경 + commit + push
- [ ] GitHub에서 Pull Request 생성
- [ ] 본인이 본인 PR 머지 ("Squash and merge" 또는 "Merge commit" 체험)

### 자랑하기

PR URL을 복사해서 카톡으로 보내기:
```
나 첫 Pull Request 만들었어요!
https://github.com/<user>/<user>/pull/1
```

다음: [`06-ai-review.md`](06-ai-review.md) — Claude/Copilot에게 코드 리뷰 시키기.
