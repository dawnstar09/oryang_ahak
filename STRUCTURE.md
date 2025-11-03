# Next.js 프로젝트 구조 가이드

## 📂 최종 프로젝트 구조

```
Oryang_WordUp/
├── 📁 app/                          # Next.js 14 App Router (페이지)
│   ├── layout.tsx                  # 🔹 전체 레이아웃 (Navigation 포함)
│   ├── page.tsx                    # 🔹 홈 페이지
│   ├── globals.css                 # 🎨 전역 스타일
│   │
│   ├── 📁 auth/                     # 인증
│   │   ├── auth.module.css
│   │   ├── 📁 login/
│   │   │   └── page.tsx            # 로그인
│   │   └── 📁 signup/
│   │       └── page.tsx            # 회원가입
│   │
│   ├── 📁 game/                     # 게임
│   │   ├── page.tsx                # 빙고 게임
│   │   └── game.module.css
│   │
│   ├── 📁 vocabulary-up/            # 어휘업
│   │   └── page.tsx                # 골든벨
│   │
│   ├── 📁 dictionary/               # 사전
│   │   ├── page.tsx                # 단어 사전
│   │   └── dictionary.module.css
│   │
│   ├── 📁 goods/                    # 굿즈
│   │   ├── page.tsx                # 굿즈 스토어
│   │   └── goods.module.css
│   │
│   ├── 📁 column/                   # 칼럼
│   │   ├── page.tsx                # 칼럼 목록
│   │   └── column.module.css
│   │
│   └── 📁 mypage/                   # 마이페이지
│       ├── page.tsx                # 내 정보
│       └── mypage.module.css
│
├── 📁 components/                   # 공통 컴포넌트
│   └── Navigation.tsx              # 🔹 네비게이션 바
│
├── 📁 hooks/                        # 커스텀 훅
│   └── useAuth.tsx                 # 🔹 Firebase 인증 훅
│
├── 📁 lib/                          # 유틸리티
│   ├── firebase.ts                 # 🔹 Firebase 초기화
│   └── utils.ts                    # 유틸 함수
│
├── 📁 public/                       # 정적 파일
│   ├── daeshin-logo.png           # 학교 로고
│   ├── emblem.png
│   ├── logo.png
│   ├── sym_mark.png
│   ├── KakaoTalk_20250612_230125073.png
│   └── WordUp_list.csv            # 🔹 단어 데이터
│
├── types.ts                        # 🔹 TypeScript 타입 정의
├── package.json                    # 패키지 설정
├── tsconfig.json                   # TypeScript 설정
├── next.config.js                  # Next.js 설정
├── .gitignore                      # Git 무시 파일
├── .env.example                    # 환경변수 예시
├── README.md                       # 프로젝트 설명
└── PROJECT_STRUCTURE.md            # 상세 구조 문서
```

## 🗑️ 삭제된 파일들 (구 HTML 버전)

다음 파일들이 정리되었습니다:
- ❌ `index.html`, `login.html`, `signup.html`
- ❌ `game.html`, `dictionary.html`, `goldenbell.html`
- ❌ `attendance.html`, `game-level.html`
- ❌ `styles.css`, `game.css`, `dictionary.css`, etc.
- ❌ `script.js`, `game.js`, `dictionary.js`, `auth.js`, etc.
- ❌ `attendance.docx`

## 🎯 핵심 파일 설명

### 1️⃣ `app/layout.tsx`
- 전체 애플리케이션의 루트 레이아웃
- `<Navigation />` 컴포넌트 포함
- `AuthProvider`로 전역 인증 상태 관리

### 2️⃣ `components/Navigation.tsx`
- 모든 페이지에 표시되는 네비게이션 바
- 로그인/로그아웃 상태 표시
- 페이지 라우팅 링크

### 3️⃣ `hooks/useAuth.tsx`
- Firebase 인증 관련 커스텀 훅
- `login()`, `logout()`, `signup()` 함수 제공
- 사용자 정보 전역 상태 관리

### 4️⃣ `lib/firebase.ts`
- Firebase 초기화 코드
- Firestore, Auth 인스턴스 export

### 5️⃣ `types.ts`
- TypeScript 타입 정의
- `User`, `Word`, `Goods`, `Column` 등

## 📦 라우팅 구조

| URL | 파일 경로 | 설명 |
|-----|----------|------|
| `/` | `app/page.tsx` | 홈 페이지 |
| `/auth/login` | `app/auth/login/page.tsx` | 로그인 |
| `/auth/signup` | `app/auth/signup/page.tsx` | 회원가입 |
| `/game` | `app/game/page.tsx` | 게임 |
| `/vocabulary-up` | `app/vocabulary-up/page.tsx` | 어휘업 |
| `/dictionary` | `app/dictionary/page.tsx` | 사전 |
| `/goods` | `app/goods/page.tsx` | 굿즈 |
| `/column` | `app/column/page.tsx` | 칼럼 |
| `/mypage` | `app/mypage/page.tsx` | 마이페이지 |

## 🚀 실행 명령어

```bash
# 개발 서버
npm run dev

# 프로덕션 빌드
npm run build

# 프로덕션 실행
npm start

# 린트 체크
npm run lint
```

## 🔧 설치 필요 패키지

```bash
npm install
```

모든 의존성이 `package.json`에 정의되어 있습니다:
- `next`: Next.js 프레임워크
- `react`, `react-dom`: React 라이브러리
- `firebase`: Firebase SDK
- `papaparse`: CSV 파싱
- `typescript`: TypeScript

## ✅ 체크리스트

프로젝트가 제대로 설정되었는지 확인:

- [x] 모든 HTML/CSS/JS 파일 삭제됨
- [x] 정적 파일들이 `public/` 폴더로 이동
- [x] Next.js App Router 구조 완성
- [x] Firebase 설정 완료
- [x] TypeScript 타입 정의 완료
- [x] CSS Modules 적용
- [x] 네비게이션 컴포넌트 생성
- [x] 인증 훅 구현
- [x] 모든 페이지 생성

## 🎨 스타일링 방식

- **전역 스타일**: `app/globals.css`
- **컴포넌트 스타일**: CSS Modules (`.module.css`)
- **인라인 스타일**: 필요시 JSX 내에서 사용

## 📝 다음 단계

1. `npm install` 실행
2. `npm run dev` 실행
3. Firebase Console에서 데이터 추가
4. 각 기능 테스트
5. 배포 준비

---

**✨ 깔끔한 Next.js 구조로 변환 완료!**
