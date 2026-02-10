# 배포 가이드

## 배포 전 준비사항

### 1. 필수 정보 업데이트

#### Contact 정보 (src/components/Contact.jsx)
```javascript
// LinkedIn URL 추가
<a href="https://www.linkedin.com/in/your-username" ...>

// GitHub URL 추가
<a href="https://github.com/your-username" ...>
```

#### OG 이미지 (public/og-image.svg 또는 .png/.jpg)
현재는 placeholder SVG입니다. 실제 프로필 이미지로 교체하세요.
- 권장 크기: 1200x630px (가로:세로 = 1.91:1)
- 형식: PNG, JPG, SVG 모두 가능

#### 배포 도메인 (index.html)
```html
<meta property="og:url" content="https://your-actual-domain.com" />
```

### 2. 선택 사항: Projects 섹션 업데이트
Projects 섹션 활성화 필요 시 `src/components/Projects.jsx`를 수정합니다.

---

## 배포 옵션

### Option 1: Vercel (권장)

1. GitHub에 프로젝트 push
   ```bash
   git init
   git add .
   git commit -m "Initial commit: profile website"
   git remote add origin https://github.com/your-username/my-profile-site
   git branch -M main
   git push -u origin main
   ```

2. [vercel.com](https://vercel.com)에서 가입/로그인

3. "Add New Project" → GitHub 저장소 선택

4. 설정 자동 감지 (Vite 프로젝트 인식)
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - 자동으로 올바르게 설정됨

5. Deploy 클릭 → 배포 완료

**장점**: 무료, 가장 간단한 배포, 자동 빌드 & 배포

---

### Option 2: Netlify

1. GitHub에 프로젝트 push (위 1단계 참조)

2. [netlify.com](https://netlify.com)에서 가입/로그인

3. "New site from Git" → GitHub 저장소 선택

4. Build settings 설정
   - Build Command: `npm run build`
   - Publish Directory: `dist`

5. Deploy 클릭 → 배포 완료

**장점**: 무료, Vercel과 유사한 DX

---

### Option 3: GitHub Pages

1. GitHub에 프로젝트 push

2. 저장소 Settings → Pages

3. Source → Deploy from a branch
   - Branch: `main`, Folder: `/ (root)`

4. 아래 단계 필요:
   ```bash
   # vite.config.js 수정 (선택)
   export default defineConfig({
     base: '/my-profile-site/',  # 저장소명과 일치
     plugins: [react()],
   })
   ```

5. GitHub Actions로 자동 배포 설정

**단점**: 저장소명이 URL에 포함됨 (custom domain 설정 필요)

---

### Option 4: 자체 서버/호스팅

1. 프로덕션 빌드 생성
   ```bash
   npm run build
   ```

2. `dist/` 폴더 내용을 호스팅 서버에 업로드

3. 서버 설정 (SPA 라우팅)
   - 모든 경로에 `index.html`을 제공하도록 설정
   - 예: nginx, Apache, Node.js 서버

**예시 (Node.js Express)**
```javascript
const express = require('express');
const app = express();

app.use(express.static('dist'));
app.get('*', (req, res) => {
  res.sendFile('dist/index.html');
});

app.listen(3000);
```

---

## 배포 후 검증

### 1. 사이트 접속 확인
- [ ] 홈페이지 로드 확인
- [ ] 모바일/태블릿/데스크톱 렌더링 확인

### 2. 앵커 링크 동작 확인
- [ ] "#about" 링크 동작
- [ ] "#skills" 링크 동작
- [ ] "#projects" 링크 동작
- [ ] "#contact" 링크 동작

### 3. 버튼 기능 확인
- [ ] "프로젝트 보기" 클릭 → #projects로 스크롤
- [ ] "연락하기" 클릭 → #contact로 스크롤
- [ ] 이메일 버튼 클릭 → 메일 클라이언트 열기

### 4. SEO 메타데이터 확인
- [ ] 브라우저 개발자 도구에서 meta 태그 확인
- [ ] OG 미리보기: [ogp.me](https://ogp.me) 또는 [socialsharepreview.com](https://www.socialsharepreview.com)에서 확인

### 5. 성능 확인
- [ ] [PageSpeed Insights](https://pagespeed.web.dev)에서 성능 점수 확인
- [ ] 로딩 시간 확인 (Lighthouse)

---

## 도메인 설정 (Custom Domain)

### Vercel
1. Vercel 프로젝트 Settings
2. Domains 탭
3. "Add Domain" → 구매한 도메인 입력
4. DNS 레코드 설정 (Vercel 가이드 참조)

### Netlify
1. 사이트 Settings → Domain management
2. "Add custom domain"
3. DNS 레코드 설정 (Netlify 가이드 참조)

### 도메인 구매처
- GoDaddy, Namecheap, Google Domains 등
- 한국: Gabia, 아마존 Route53 등

---

## 갱신 및 유지보수

### 콘텐츠 수정 후 배포
```bash
# 로컬 수정 후
git add .
git commit -m "Update [section]: description"
git push origin main

# Vercel/Netlify는 자동으로 빌드 & 배포
```

### 패키지 업데이트 (월 1회 권장)
```bash
npm update
npm run build  # 테스트
git add .
git commit -m "Update dependencies"
git push origin main
```

### GitHub에서 security alerts 모니터링
- 보안 취약점 알림 받기
- 자동 pull request로 업데이트 제안

---

## 예상 비용

| 방법 | 도메인 | 호스팅 | 합계 |
|------|--------|--------|------|
| Vercel + 무료 도메인 | 무료 (vercel.app) | 무료 | 무료 |
| Vercel + 커스텀 도메인 | $8~12/년 | 무료 | $8~12/년 |
| Netlify + 무료 도메인 | 무료 (netlify.app) | 무료 | 무료 |
| GitHub Pages + 커스텀 도메인 | $8~12/년 | 무료 | $8~12/년 |
| 자체 서버 | $8~12/년 | $5~15/월 | $68~192/년 |

**권장**: Vercel 무료 버전 (vercel.app 서브도메인) 또는 Netlify

---

## 문제 해결

### 배포 후 스타일이 적용되지 않음
- 브라우저 캐시 초기화 (Ctrl+F5 또는 Cmd+Shift+R)
- CDN 캐시 무효화 (Vercel/Netlify 대시보드에서 수행)

### 앵커 링크가 동작하지 않음
- 배포된 사이트에서 Network 탭 확인
- index.html이 올바르게 제공되는지 확인
- SPA 라우팅 설정 확인

### OG 이미지가 미리보기에 나타나지 않음
- public/og-image 파일이 dist에 복사되었는지 확인
- og:image path가 올바른지 확인 (절대 경로 또는 전체 URL)

---

## 추가 리소스

- [Vite 배포 가이드](https://vitejs.dev/guide/build.html)
- [Vercel 문서](https://vercel.com/docs)
- [Netlify 문서](https://docs.netlify.com)
- [Tailwind CSS 성능 최적화](https://tailwindcss.com/docs/optimizing-for-production)
