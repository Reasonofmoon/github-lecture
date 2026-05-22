# Git/GitHub 시작하기 — 학생용 10편 실습 시리즈

코딩을 처음 배우는 한국 학생을 위한 **Git·GitHub·Claude.ai** 실습 슬라이드 모음.
강사 화면에 띄워두고 학생이 같이 따라하는 형식으로 설계됐고, 매 단계마다 *지금 할 일*·*Claude에게 부탁할 말*·*잘 됐는지 확인*·*안 되면* 4가지를 분리된 슬라이드로 보여줍니다.

🔗 **공개 사이트**: https://reasonofmoon.github.io/github-lecture/

---

## 📚 강의 목차

| # | 제목 | 분류 |
|---|------|------|
| 00 | [Git이 뭐예요? 왜 학생도 알아야 할까요?](00-why-git.html) | 이론 · 15분 |
| 01 | [환경 만들기 — GitHub · Desktop · Claude](01-setup.html) | 셋업 · 15분 |
| 02 | [첫 저장소, 첫 commit](02-first-commit.html) | 실습 · 15분 |
| 03 | [마크다운으로 자기소개 페이지](03-profile-readme.html) | 실습 · 15분 |
| 04 | [AI 대화를 학습 일지로](04-ai-log.html) | 실습 · 15분 |
| 05 | [Branch와 Pull Request](05-branch-pr.html) | 실습 · 15분 |
| 06 | [AI에게 코드 리뷰 시키기](06-ai-review.html) | 실습 · 15분 |
| 07 | [Issue로 학습 계획 관리하기](07-issues-pm.html) | 실습 · 15분 |
| 08 | [충돌(Conflict) 만들고 풀기](08-conflicts.html) | 실습 · 15분 |
| 09 | [GitHub Pages로 포트폴리오 공개 ★](09-portfolio-pages.html) | 실습 · 15분 |

전체 인덱스: [`index.html`](index.html)

---

## ⌨️ 단축키

슬라이드 화면에서 다음 단축키가 동작합니다.

| 키 | 동작 |
|----|------|
| `←` / `→` | 슬라이드 한 장 이전/다음 |
| `Space` / `PageDown` | 다음 슬라이드 |
| `PageUp` | 이전 슬라이드 |
| `Home` / `End` | 첫 슬라이드 / 마지막 슬라이드 |
| **`Shift + ←`** | **이전 강의로 이동** |
| **`Shift + →`** | **다음 강의로 이동** |
| `R` | 첫 슬라이드로 리셋 |
| 우상단 위젯 `N/10 ▼` | 강의 점프 드롭다운 |
| 우상단 위젯 `⌂` | 목차로 |

---

## 🖥️ 로컬에서 띄우기

순수 HTML/CSS/JS — 빌드 단계 없이 정적 파일 서버 하나면 충분합니다.

```bash
# Python 3
python -m http.server 8000

# 또는 Node가 있다면
npx serve .
```

그리고 `http://localhost:8000`에서 열면 됩니다.

> 단순히 HTML 파일을 더블클릭해서 열어도 대부분 동작하지만, 일부 브라우저에서 모듈 스크립트 / 폰트 / shadow DOM에서 `file://` 제약이 걸리므로 로컬 서버 사용을 권장합니다.

---

## 🗂️ 디렉토리 구조

```
.
├── index.html                # 강의 목차 (10편 카드)
├── 00-why-git.html …         # 강의 슬라이드 10편
├── 09-portfolio-pages.html
├── deck-stage.js             # 슬라이드 엔진 (web component)
├── shared/
│   ├── lecture-nav.js        # 강의 간 이동 위젯
│   ├── deck.css              # 슬라이드 공통 스타일
│   ├── colors_and_type.css   # 색·타이포 토큰
│   └── logo-mark.svg
└── uploads/                  # 원본 마크다운 대본
```

---

## 🎨 디자인

- 색·타이포: Read Master Academy (`--rm-green-*`, `--rm-gold-*`) 토큰
- 폰트: Pretendard (한글), Geist (영문/숫자), JetBrains Mono (코드)
- 슬라이드 캔버스: 1920 × 1080, `transform: scale()`로 자동 letterbox

---

## 📝 라이선스

학습 목적의 시리즈입니다. 사용·인용은 자유롭게 하시고, 출처(Read Master Academy)를 함께 표기해 주세요.
