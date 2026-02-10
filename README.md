# 서준영 - 프로필 웹사이트

## 프로젝트 개요

제조공정 엔지니어 서준영의 개인 프로필 SPA(Single Page Application)입니다.
공정 설계, 자동화, 데이터 분석 분야의 경력과 스킬을 제시합니다.

## 기술 스택

- **프레임워크**: Vite + React
- **스타일링**: Tailwind CSS v4
- **애니메이션**: Framer Motion
- **아이콘**: Lucide React
- **폰트**: Inter (본문) + JetBrains Mono (강조)

## 프로젝트 구조

```
my-profile-site/
├── index.html                  # SEO 메타데이터 포함
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── public/
│   └── og-image.svg            # OG(Open Graph) 이미지
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css               # 글로벌 스타일 (smooth scroll, blueprint 그리드)
    └── components/
        ├── Header.jsx          # 네비게이션 + 섹션 active 강조
        ├── Hero.jsx            # 히어로 섹션 (핵심 메시지 + CTA)
        ├── About.jsx           # 자기소개
        ├── Skills.jsx          # 스킬 카테고리별 카드
        ├── Projects.jsx        # 프로젝트 섹션 (추후 업데이트 예정)
        ├── Contact.jsx         # 연락 정보 (mailto + SNS placeholder)
        └── Footer.jsx          # 저작권 정보
```

## 시작하기

### 설치

```bash
npm install
```

### 개발 서버 실행

```bash
npm run dev
```

브라우저가 자동으로 열리며, 기본값은 `http://localhost:3000`입니다.
포트가 이미 사용 중이면 다음 포트를 자동으로 시도합니다.

### 프로덕션 빌드

```bash
npm run build
```

빌드된 파일은 `dist/` 폴더에 생성됩니다.

### 빌드 미리보기

```bash
npm run preview
```

## 디자인 컨셉

### 색상 팔레트

- **배경**: 다크 네이비 (`#0a0f1e`)
- **카드**: 딥 블루 (`#1e3a5f`)
- **포인트**: 테크 블루 (`#00d4ff`) - 링크, 버튼, 구분선에만 사용

### 분위기

- Blueprint 느낌의 그리드 배경
- 절제된 정밀함과 신뢰감 우선
- 과한 네온/반짝임 금지

### 애니메이션

- Framer Motion으로 섹션 등장 시 **fade-in + 약한 y 이동**만 적용
- 과도한 애니메이션 금지

## 주요 기능

### 1. Header (네비게이션)

- 로고/이름 표시
- About, Skills, Projects, Contact 앵커 링크
- IntersectionObserver로 현재 섹션 자동 강조
- 모바일 메뉴 지원

### 2. Hero (히어로 섹션)

- 핵심 메시지: "공정 설계·자동화·데이터 분석으로 현장 개선을 만드는 엔지니어"
- 보조 설명 (1~2줄)
- CTA 버튼 2개: "프로젝트 보기", "연락하기"

### 3. About (자기소개)

- 서준영의 자기소개
- "저는 제조공정 설계 및 개발을 하고 있습니다."
- 전문 분야 설명

### 4. Skills (스킬 카드)

4개 카테고리별 카드 레이아웃:

| 카테고리 | 스킬 | 설명 |
|---------|------|------|
| 프로세스 설계 | AutoCAD, Inventor, MATLAB | 공정 레이아웃 설계 및 시뮬레이션 경험 |
| 데이터 분석 | Python, Excel/VBA, R | 검사/생산 데이터 정리 자동화 및 리포트 생성 경험 |
| 제조 방법론 | Six Sigma, FMEA, QA Matrix | 공정 리스크 분석 및 품질 개선 항목 도출 경험 |
| 시스템 | SAP, PLC Programming | I/O 구성, 인터락 로직 등 현장 제어 로직 설계 경험 |

각 카드에는:
- 스킬 태그/배지 형태
- 실제 업무 설명 1줄
- 경험도 표시 (Familiar / Proficient / Advanced)

### 5. Projects (프로젝트)

- 현재 비어 있음 (추후 업데이트 예정)
- 간단한 안내 문구

### 6. Contact (연락처)

- 이메일 (mailto 링크): Sidus97@naver.com
- LinkedIn placeholder (추후 업데이트)
- GitHub placeholder (추후 업데이트)

### 7. Footer (푸터)

- 저작권 정보 + 이름

## SEO & OG 메타데이터

`index.html`에 포함된 메타데이터:

```html
<title>서준영 - 제조공정 엔지니어</title>
<meta name="description" content="..." />
<meta property="og:title" content="..." />
<meta property="og:description" content="..." />
<meta property="og:image" content="/og-image.svg" />
<meta property="og:url" content="https://your-domain.com" />
```

## 사용자 설정 항목 (Placeholder)

배포 전에 다음 항목들을 실제 정보로 업데이트하세요:

| 항목 | 파일 | 위치 | 현재 값 |
|------|------|------|--------|
| LinkedIn URL | `src/components/Contact.jsx` | 버튼 href | `#` |
| GitHub URL | `src/components/Contact.jsx` | 버튼 href | `#` |
| OG 이미지 | `public/og-image.svg` | 전체 파일 | placeholder |
| 배포 도메인 | `index.html` | og:url | `https://your-domain.com` |

## 반응형 지원

- **모바일**: 375px 이상
- **태블릿**: 768px 이상
- **데스크톱**: 1280px 이상

모든 섹션이 반응형으로 설계되었습니다.

## 빠른 시작 체크리스트

- [x] Vite + React 프로젝트 초기화
- [x] Tailwind CSS 설정
- [x] Framer Motion, Lucide React 설치
- [x] 글로벌 CSS 및 smooth scroll 설정
- [x] Header (앵커 링크 + IntersectionObserver)
- [x] Hero (고정 문장 + CTA)
- [x] About 섹션
- [x] Skills (카드 + 설명 + 배지)
- [x] Projects (공란 유지)
- [x] Contact (mailto + placeholder)
- [x] Footer
- [x] Framer Motion fade-in 애니메이션
- [x] 반응형 레이아웃 검증
- [x] 개발 서버 동작 확인
- [x] 프로덕션 빌드 테스트

## 다음 단계

1. **LinkedIn/GitHub URL 추가**: `Contact.jsx`의 placeholder 업데이트
2. **OG 이미지 교체**: `public/og-image.svg`를 실제 프로필/대표 이미지로 교체
3. **배포 도메인 설정**: `index.html`의 og:url 업데이트
4. **프로젝트 추가**: Projects 섹션에 실제 프로젝트 추가 시 업데이트
5. **배포**: Vercel, Netlify, GitHub Pages 등으로 배포

## 파일 크기 (Production Build)

- HTML: 1.28 kB (gzip: 0.62 kB)
- CSS: 14.98 kB (gzip: 3.64 kB)
- JS: 324.12 kB (gzip: 104.00 kB)

## 라이선스

개인 프로필 웹사이트입니다.
