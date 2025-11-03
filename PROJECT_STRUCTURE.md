# 오량 어학사전 - Next.js 버전

대전대신고등학교 학생들을 위한 어휘 학습 플랫폼을 Next.js로 마이그레이션한 버전입니다.

## 📁 프로젝트 구조

```
Oryang_WordUp/
├── app/                          # Next.js 14 App Router
│   ├── layout.tsx               # 루트 레이아웃 (Navigation 포함)
│   ├── page.tsx                 # 홈 페이지 (오늘의 단어)
│   ├── globals.css              # 전역 스타일
│   ├── auth/                    # 인증 관련
│   │   ├── login/
│   │   │   └── page.tsx        # 로그인 페이지
│   │   ├── signup/
│   │   │   └── page.tsx        # 회원가입 페이지
│   │   └── auth.module.css      # 인증 스타일
│   ├── game/                    # 단어 게임 (빙고)
│   │   ├── page.tsx
│   │   └── game.module.css
│   ├── vocabulary-up/           # 어휘업 (골든벨)
│   │   └── page.tsx
│   ├── dictionary/              # 어학사전
│   │   ├── page.tsx
│   │   └── dictionary.module.css
│   ├── goods/                   # 굿즈 스토어
│   │   ├── page.tsx
│   │   └── goods.module.css
│   ├── column/                  # 칼럼
│   │   ├── page.tsx
│   │   └── column.module.css
│   └── mypage/                  # 마이페이지
│       ├── page.tsx
│       └── mypage.module.css
├── components/                   # 공통 컴포넌트
│   └── Navigation.tsx           # 네비게이션 바
├── hooks/                       # 커스텀 훅
│   └── useAuth.tsx              # Firebase 인증 훅
├── lib/                         # 유틸리티 함수
│   ├── firebase.ts              # Firebase 초기화
│   └── utils.ts                 # 유틸리티 함수
├── public/                      # 정적 파일
│   ├── daeshin-logo.png        # 학교 로고
│   └── WordUp_list.csv         # 단어 데이터
├── types.ts                     # TypeScript 타입 정의
├── package.json                 # 패키지 설정
├── tsconfig.json                # TypeScript 설정
└── next.config.js               # Next.js 설정
```

## 🎯 주요 기능

### 1. **홈** (/)
- 오늘의 단어 카드 (클릭하여 뒤집기)
- 실시간 랭킹 표시
- 기존 HTML UI 완전 유지

### 2. **게임** (/game)
- 단어 빙고 게임 (3단계 난이도)
- 타이머 기능
- 게임 클리어 시 포인트 획득

### 3. **어휘업** (/vocabulary-up)
- 골든벨 경쟁전 (추후 구현)
- 오량어학데이 당일 각 반별 경쟁

### 4. **사전** (/dictionary)
- CSV 데이터 기반 단어 검색
- 카테고리별 필터링
- 단어 상세 정보 표시

### 5. **굿즈** (/goods)
- 포인트로 굿즈 구매
- 재고 관리 시스템
- 구매 내역 Firebase 저장

### 6. **칼럼** (/column)
- 어휘 학습 관련 칼럼
- 칼럼 상세 보기
- Firebase Firestore 연동

### 7. **마이페이지** (/mypage)
- 사용자 정보 확인
- 보유 포인트 표시
- 구매한 굿즈 목록
- 출석 현황

### 8. **로그인/회원가입** (/auth/login, /auth/signup)
- Firebase Authentication 기반
- 이메일/비밀번호 인증
- 사용자 정보 Firestore 저장

## 🚀 설치 및 실행

### 1. 의존성 설치
```bash
npm install
```

### 2. 개발 서버 실행
```bash
npm run dev
```

브라우저에서 `http://localhost:3000` 접속

### 3. 프로덕션 빌드
```bash
npm run build
npm start
```

## 📦 사용된 기술 스택

- **Next.js 14** - React 프레임워크 (App Router)
- **TypeScript** - 타입 안정성
- **Firebase** - 인증, Firestore 데이터베이스
- **CSS Modules** - 스타일링
- **PapaParse** - CSV 파싱

## 🔥 Firebase 설정

`lib/firebase.ts`에 Firebase 설정이 포함되어 있습니다. 

### Firestore 컬렉션 구조:

```
users/
  {uid}/
    - email: string
    - name: string
    - points: number
    - purchasedGoods: string[]
    - attendance: string[]
    - createdAt: Date

goods/
  {goodsId}/
    - name: string
    - price: number
    - stock: number
    - imageUrl: string
    - description: string

columns/
  {columnId}/
    - title: string
    - content: string
    - author: string
    - createdAt: Date
```

## 🎨 UI/UX 특징

- 기존 HTML 디자인 100% 유지
- Figma 스타일 네비게이션
- 녹색 계열 (#2E7D66) 통일된 컬러
- 카드 플립 애니메이션
- 반응형 디자인

## 🔄 기존 HTML → Next.js 변환 내역

| 기존 파일 | Next.js 경로 | 변경사항 |
|---------|-------------|---------|
| index.html | app/page.tsx | React 컴포넌트화, UI 동일 |
| login.html | app/auth/login/page.tsx | Firebase 인증 통합 |
| signup.html | app/auth/signup/page.tsx | Firebase 인증 통합 |
| game.html | app/game/page.tsx | 상태 관리 개선 |
| dictionary.html | app/dictionary/page.tsx | CSV 로딩 최적화 |
| goldenbell.html | app/vocabulary-up/page.tsx | 준비 중 페이지 |
| - | app/goods/page.tsx | 새로 추가 |
| - | app/column/page.tsx | 새로 추가 |
| - | app/mypage/page.tsx | 새로 추가 |

## ⚠️ 참고사항

- TypeScript 에러는 패키지 설치 후 해결됩니다 (`npm install`)
- Firebase 데이터베이스에 초기 데이터 설정이 필요합니다
- 굿즈/칼럼 데이터는 Firebase Console에서 수동 입력 필요
- WordUp_list.csv 파일은 public 폴더에 있어야 합니다

## 📝 포인트 시스템

- 게임 완료: 게임 난이도별 포인트 지급
- 칼럼 문제 풀이: 문제당 포인트 지급
- 굿즈 구매: 포인트 차감
- 출석 체크: 매일 포인트 지급 (추후 구현)

## 🤝 기여

이 프로젝트는 대전대신고등학교 학생들의 어휘력 향상을 위해 제작되었습니다.

---

Made with ❤️ for 대전대신고등학교
