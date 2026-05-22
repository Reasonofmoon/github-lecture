# 7편 · Issue로 할 일 관리하기 (나도 PM)

> 15분 · 이번 편이 끝나면 *내 학습 계획*이 GitHub Issue + Project board로 운영됩니다.
>
> 핵심 메시지: "Issue는 개발자의 to-do 리스트가 아니라 *내 인생의 학습 계획표*예요. 학생도 Project Manager가 될 수 있어요."

## 영상 시작 멘트 (15초)

> "오늘은 GitHub의 *지금까진 안 썼던* 다른 기능들을 보여드릴게요. Issue + Label + Project board. 개발자만 쓰는 거 같지만, *학생이 학기 계획 짜는 데* 이만큼 좋은 도구가 없어요. 노션 보드 같은 효과인데 무료고, GitHub 안에서 다 끝나요."

---

## 7.1 Issue가 뭐예요? (2분)

### 비유

> "Issue = *포스트잇*. 책상 위에 붙어있는 *해야 할 일* 또는 *고민 거리* 한 장.
> 다른 점은 — Issue는 *URL이 있어서* 누구에게나 공유 가능. 그리고 *영구 보존*."

### 학생이 쓰면 좋은 케이스

| 케이스 | Issue 제목 예시 |
|---|---|
| 학습 계획 | "토익 LC 매일 30분 (2개월 챌린지)" |
| 책 1권 읽기 | "원서 정리 — Atomic Habits" |
| 미래 프로젝트 | "포트폴리오 사이트 만들기" |
| 시험 준비 | "기말고사 영어 D-30" |
| 졸업작품 아이디어 | "졸업작품 후보 3개 brainstorm" |

---

## 7.2 Issue 5개 만들기 (5분)

### 어떤 repo에 만들어요?

4편의 `learning-log` repo가 적합. 또는 새 repo `study-plan` 만들어도 OK.

### 지금 할 일

1. repo 페이지 → **Issues** 탭 → **New issue**
2. 다음 5개를 차례로 만들기:

**Issue 1**:
```
제목: 토익 LC 매일 30분 (2개월 챌린지)
본문:
## 목표
- [ ] 매일 30분 LC 듣기 (60일)
- [ ] 매주 일요일 진단 1회 (8회)
- [ ] 최종 목표: 850점

## 시작일 / 종료일
2026-05-13 ~ 2026-07-13

## 메모
- 주말도 빠짐없이
- 못 하면 다음날 1시간으로
```

**Issue 2**:
```
제목: 원서 정리 — Atomic Habits
본문:
## 책 정보
- 저자: James Clear
- 챕터 수: 20개
- 매주 5챕터 → 4주 완성

## 진행
- [ ] Ch 1-5 (1주차)
- [ ] Ch 6-10 (2주차)
- [ ] Ch 11-15 (3주차)
- [ ] Ch 16-20 (4주차)
- [ ] 전체 요약 글 1개 작성

## 산출물
`summaries/atomic-habits.md` 파일로 commit
```

**Issue 3**:
```
제목: 포트폴리오 사이트 만들기 (9편 미리)
본문:
## 목표
시리즈 9편에서 만들 GitHub Pages 사이트 미리 기획

## 포함할 콘텐츠
- [ ] 자기소개 (3편 README 활용)
- [ ] 프로젝트 3개 링크 (이 시리즈 산출물들)
- [ ] 연락처
- [ ] 학습 일지 링크

## 디자인 컨셉
베이지 + 남색, 미니멀, 모바일 우선
```

**Issue 4**:
```
제목: 졸업작품 후보 3개 brainstorm
본문:
## 후보
- [ ] 영어 학습자용 AI 첨삭 도구 (Claude API)
- [ ] 한국 학생용 GitHub 가이드북 (이 시리즈 확장)
- [ ] [후보 3 미정]

## 결정 기준
- 졸업 후에도 *내 자산*으로 남을 것
- 영어 교육과 *연결되어야 함*
- 너무 크지 않을 것 (3개월 안에 v1)

## 결정 마감
2026-06-30
```

**Issue 5**:
```
제목: 이번 학기 GPA 4.0 도전
본문:
## 과목별 현재 상태
- [ ] 영문법: A0 유지
- [ ] 영어교수법: A0 도전
- [ ] 영미문화: A- → A0
- [ ] 교양 1: B+ → A-
- [ ] 교양 2: A-

## 주간 계획
매주 일요일 회고 + 다음주 계획 commit
```

### Claude에게 부탁할 말 (Issue 본문 막힐 때)

```
저는 "이번 학기 GPA 4.0 도전" 라는 GitHub Issue를 작성하려고 해요.
현재 과목 5개를 듣고 있어요. Issue 본문을 마크다운으로 작성해 주세요.

구조:
- ## 과목별 현재 상태 (체크박스)
- ## 주간 계획 (1~2줄)
- ## 위험 신호 (어떤 신호 보이면 조정할지)

10줄 이내로.
```

### 잘 됐는지 확인

repo의 Issues 탭에 5개 Issue 표시. 각각 번호 `#1` ~ `#5`.

---

## 7.3 Label 만들기 (3분)

### Label = 색깔 분류

Issue가 많아지면 *주제별 색깔 라벨*이 유용. 예: 빨강 = 시급, 파랑 = 학습.

### 지금 할 일

1. repo → Issues 탭 → **Labels** (오른쪽 버튼)
2. **New label** 클릭
3. 다음 3개 생성:

| 이름 | 색 (예시) | 의미 |
|---|---|---|
| `priority:high` | 빨강 (#d73a4a) | 이번 주 안에 |
| `area:study` | 파랑 (#0075ca) | 학습 관련 |
| `status:in-progress` | 노랑 (#fbca04) | 진행 중 |

(Color 옆 색 사각형 클릭 → 직접 hex 입력 또는 기본 색 선택)

### 각 Issue에 Label 붙이기

1. Issue 1 (토익) → 우측 패널 **Labels** → `priority:high`, `area:study`, `status:in-progress`
2. Issue 2 (책) → `area:study`
3. Issue 3 (포트폴리오) → `area:study` (시리즈 9편에서 진행 예정)
4. Issue 4 (졸업작품) → `priority:high`
5. Issue 5 (GPA) → `priority:high`, `area:study`, `status:in-progress`

### 잘 됐는지 확인

Issues 탭에서 각 Issue 옆에 색깔 라벨 표시.

### 필터 활용

Issues 탭 상단 검색칸:
- `label:"priority:high"` → 시급한 것만
- `label:"area:study" is:open` → 진행 중인 학습 항목만

---

## 7.4 Project board 만들기 (4분)

### Project board = 칸반 보드

> 노션 Board 뷰 또는 Trello 와 같은 기능. *Issue를 컬럼에 끌어다 놓아서* 진행 상태 시각화.

### 지금 할 일

1. 본인 프로필 (`https://github.com/<username>`) → 상단 메뉴 **Projects**
2. **New project** 초록 버튼
3. Template: **Board** 선택
4. Project name: `학습 PM 2026` (또는 본인 선호)
5. **Create project**

### 컬럼 설정

기본 3개 컬럼:
- **Todo** (할 일)
- **In Progress** (진행 중)
- **Done** (완료)

원하면 컬럼 추가/변경 가능 (예: "Backlog" — 나중에 할 일).

### Issue를 보드에 추가

1. 보드 화면 → 컬럼 아래 **+ Add item** 또는 **Add items**
2. 검색: `repo:<username>/learning-log is:issue`
3. 5개 Issue 모두 선택 → Add
4. 드래그로 컬럼에 배치:
   - Todo: Issue 2 (책), Issue 3 (포트폴리오), Issue 4 (졸업작품)
   - In Progress: Issue 1 (토익), Issue 5 (GPA)
   - Done: (아직 없음)

### 잘 됐는지 확인

3개 컬럼에 Issue들이 카드처럼 배치됨. 각 카드에 라벨 색이 미리보기로 표시.

---

## 7.5 Issue 1개 close (1분)

### 시연용

가장 빨리 끝낼 수 있는 *작은 Issue* 하나를 만들어 즉시 close 해보기:

1. **New issue**
2. 제목: `7편 강의 따라하기` 본문: `오늘 강의 끝까지 듣기`
3. Submit → 생성 즉시 페이지 하단 **Close issue** 클릭

### 효과

- Issues 탭에서 *Open* / *Closed* 분리됨
- 닫힌 Issue도 *URL은 영구*, *내용은 영구*
- 보드의 Done 컬럼으로 자동 이동 (Automation 설정 시) 또는 수동 드래그

### "내가 한 일은 사라지지 않는다"

> 1년 후에 Issues 탭의 *Closed* 필터를 보면 *내가 1년 동안 끝낸 일 전체* 목록이 보입니다. 면접 자기소개에 *근거*로 쓸 수 있는 자산.

---

## 7.6 마무리 (1분)

### 강사 멘트

> "축하해요. 방금 GitHub *학습 PM*이 됐어요. Issue는 *내 계획*, Label은 *분류*, Project board는 *진행 현황*. 셋이 합쳐지면 노션 보드와 똑같은 효과인데 *내 GitHub 잔디까지 채워줘요*. 다음 편에서는 가장 무서웠던 *충돌(conflict)*을 일부러 만들어서 *해결하는 자신감*을 챙깁니다."

### 보너스 — Issue 끼리 *참조*

Issue 본문에서 `#1`, `#2` 같은 *번호* 입력하면 다른 Issue로 자동 링크됨.

```
이 Issue는 #3 (포트폴리오)의 준비 작업이에요.
```

→ GitHub이 자동으로 링크 변환 + 두 Issue가 *서로 참조*되도록 표시.

### 이번 편 체크리스트

[`../checklist.md`](../checklist.md) 의 "7편" 섹션:

- [ ] Issue 5개 생성 (학습 계획 / 책 1권 / 영어 회화 / 포트폴리오 / 졸업작품)
- [ ] Label 3개 만들기 (`priority:high`, `area:study`, `status:in-progress`)
- [ ] Project board 생성 + Issue들을 To Do / Doing / Done에 배치
- [ ] 1개 Issue 완료 → close

다음: [`08-conflicts.md`](08-conflicts.md) — 충돌 해결.
