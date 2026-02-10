# 빠른 시작 가이드 (Quick Start)

## 🚀 5분 안에 시작하기

### 1단계: 개발 서버 실행 (1분)

```bash
npm run dev
```

✅ 자동으로 브라우저가 열립니다: http://localhost:3001

### 2단계: 파일 편집 (필요한 경우)

이 파일들을 편집하여 필요한 정보를 업데이트하세요:

#### 📧 연락처 정보 업데이트
**파일**: `src/components/Contact.jsx`

```javascript
// LinkedIn URL 변경
<a href="https://www.linkedin.com/in/your-username" ...>

// GitHub URL 변경
<a href="https://github.com/your-username" ...>
```

#### 🎨 OG 이미지 교체
**파일**: `public/og-image.svg` (또는 새 파일 추가)

1. 1200x630px 크기의 이미지 준비
2. `public/og-image.png` 또는 `public/og-image.jpg`로 저장
3. `index.html`에서 경로 확인

#### 🌐 배포 도메인 설정
**파일**: `index.html`

```html
<!-- 이 부분을 업데이트 -->
<meta property="og:url" content="https://your-actual-domain.com" />
```

### 3단계: 프로덕션 빌드 (1분)

```bash
npm run build
```

✅ `dist/` 폴더가 생성되고, 배포할 파일들이 모두 포함됩니다.

### 4단계: 배포 (실제 시간은 선택사항에 따라 다름)

#### 옵션 A: Vercel (가장 쉬움 - 권장)
```bash
# GitHub에 push
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/username/my-profile-site
git push -u origin main

# Vercel 접속: vercel.com → New Project → GitHub 저장소 선택 → Deploy
```

#### 옵션 B: Netlify
```bash
# 동일하게 GitHub에 push 후
# Netlify 접속: netlify.com → New site from Git → GitHub 저장소 선택
```

#### 옵션 C: 로컬에서 프리뷰만 보기
```bash
npm run preview
```

---

## 📋 필수 체크리스트

배포 전에 다음을 확인하세요:

- [ ] `npm run dev`에서 에러 없음
- [ ] 모든 섹션 표시됨 (Header, Hero, About, Skills, Projects, Contact)
- [ ] 링크 동작 확인
  - [ ] 헤더의 About 링크 → About 섹션으로 스크롤
  - [ ] 헤더의 Skills 링크 → Skills 섹션으로 스크롤
  - [ ] 헤더의 Projects 링크 → Projects 섹션으로 스크롤
  - [ ] 헤더의 Contact 링크 → Contact 섹션으로 스크롤
  - [ ] Hero의 "프로젝트 보기" 버튼 → Projects 스크롤
  - [ ] Hero의 "연락하기" 버튼 → Contact 스크롤
  - [ ] Contact의 이메일 버튼 → 메일 클라이언트 열기
- [ ] 모바일 화면에서도 정상 표시 (F12 → Toggle device toolbar)

---

## 🎯 자주 하는 작업

### 텍스트 수정하기

**문제**: "공정 설계·자동화·데이터 분석으로 현장 개선을 만드는 엔지니어" 수정하고 싶음

**해결**: `src/components/Hero.jsx` 편집
```jsx
<h1 className="text-4xl ...">
  공정 설계·자동화·데이터 분석으로<br />
  현장 개선을 만드는 엔지니어  {/* ← 여기를 수정 */}
</h1>
```

### 색상 변경하기

**문제**: 파란색 포인트 색상을 빨간색으로 바꾸고 싶음

**해결**: `tailwind.config.js` 수정
```javascript
colors: {
  // ... 다른 색상들
  'tech-blue': '#ff0000',  // ← 파란색 대신 빨간색
}
```

### 섹션 추가하기

**문제**: Projects 섹션에 실제 프로젝트 추가

**해결**: `src/components/Projects.jsx` 수정

현재 코드:
```jsx
<p>추후 업데이트 예정입니다.</p>
```

프로젝트 추가 후:
```jsx
<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
  <div className="bg-navy-card p-6 rounded-lg">
    <h3>프로젝트 제목</h3>
    <p>프로젝트 설명</p>
  </div>
  {/* 더 많은 프로젝트... */}
</div>
```

---

## 🔗 유용한 링크

- **개발 가이드**: README.md
- **배포 상세 가이드**: DEPLOYMENT.md
- **완료 체크리스트**: CHECKLIST.md
- **구현 보고서**: IMPLEMENTATION_SUMMARY.md

---

## ❓ 자주 묻는 질문

### Q: 개발 서버가 3001에서 실행되는 이유는?
A: 3000 포트가 다른 프로그램에서 사용 중이어서, Vite가 자동으로 3001로 변경했습니다. 정상 동작입니다.

### Q: 파일을 수정했는데 반영이 안 됨
A: 브라우저 캐시를 초기화하세요 (Ctrl+F5 또는 Cmd+Shift+R)

### Q: 이메일 링크가 동작하지 않음
A: 컴퓨터에 기본 메일 클라이언트(Outlook 등)가 설정되어 있어야 합니다.

### Q: OG 이미지를 어디에 놔야 함?
A: `public/og-image.png` (또는 .jpg, .svg)

### Q: 배포 후 수정하고 싶음
A: 파일 수정 → git push → 자동으로 배포됩니다 (Vercel/Netlify)

---

## 🎨 색상 참고

현재 사용 중인 색상들:

| 이름 | 값 | 용도 |
|------|-----|------|
| 네이비 어둠 | #0a0f1e | 배경 |
| 네이비 카드 | #1e3a5f | 카드 배경 |
| 테크 블루 | #00d4ff | 버튼, 링크, 강조 |
| 슬레이트 밝음 | #e0e7ff | 본문 텍스트 |
| 슬레이트 어둠 | #a0aec0 | 보조 텍스트 |

---

## 📱 반응형 브레이크포인트

| 크기 | 설명 |
|------|------|
| 375px | 모바일 (스마트폰) |
| 768px | 태블릿 |
| 1280px | 데스크톱 |

모든 섹션이 이 크기들에 최적화되어 있습니다.

---

## 🚀 다음 단계

1. **로컬 확인**: `npm run dev` 실행 → 모든 섹션 확인
2. **정보 업데이트**: Contact.jsx, index.html 수정
3. **빌드 테스트**: `npm run build` 실행
4. **GitHub 연동**: git init, add, commit, push
5. **배포**: Vercel 또는 Netlify 선택 → 배포

**완료!** 🎉

---

## 💡 팁

- **프리뷰**: `npm run preview`로 빌드된 버전을 로컬에서 미리보기
- **성능 테스트**: [PageSpeed Insights](https://pagespeed.web.dev) 사용
- **SEO 확인**: [ogp.me](https://ogp.me)에서 OG 메타 확인
- **모바일 테스트**: 실제 스마트폰으로 한 번은 테스트하기

---

**행운을 빕니다!** 🌟
