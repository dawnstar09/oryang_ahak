# 오량 어학사전 (Oryang WordUp)

> 대전대신고등학교 학생들을 위한 어휘 학습 플랫폼

[![Next.js](https://img.shields.io/badge/Next.js-14-black)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.4-blue)](https://www.typescriptlang.org/)
[![Firebase](https://img.shields.io/badge/Firebase-10-orange)](https://firebase.google.com/)

## 🎯 주요 기능

### 🏠 홈
- 오늘의 단어 카드 (클릭하여 뒤집기)
- 실시간 랭킹 시스템

### 🎮 게임
- 단어 빙고 게임 (3단계 난이도)
- 게임 완료 시 **포인트 획득**

### 📚 사전
- 1000개 이상의 어휘 데이터
- 카테고리별 필터링
- 실시간 검색

### 🏆 어휘업 (골든벨)
- 오량어학데이 당일 각 반별 경쟁전
- 시간차 경쟁 시스템

### 🛍️ 굿즈 스토어
- 포인트로 굿즈 구매
- 실시간 재고 관리
- 구매 내역 확인

### ✍️ 칼럼
- 어휘 학습 관련 칼럼
- 칼럼 문제 풀이로 **포인트 획득**

### 👤 마이페이지
- 보유 포인트 확인
- 구매한 굿즈 목록
- 출석 현황

## 🚀 시작하기

### 1. 설치

```bash
# 의존성 설치
npm install
```

### 2. 개발 서버 실행

```bash
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000) 접속

### 3. 프로덕션 빌드

```bash
npm run build
npm start
```

## 📁 프로젝트 구조

```
Oryang_WordUp/
├── app/                    # Next.js 14 App Router
│   ├── layout.tsx         # 루트 레이아웃
│   ├── page.tsx           # 홈 페이지
│   ├── globals.css        # 전역 스타일
│   ├── auth/              # 로그인/회원가입
│   ├── game/              # 단어 게임
│   ├── vocabulary-up/     # 어휘업 (골든벨)
│   ├── dictionary/        # 어학사전
│   ├── goods/             # 굿즈 스토어
│   ├── column/            # 칼럼
│   └── mypage/            # 마이페이지
├── components/            # 공통 컴포넌트
│   └── Navigation.tsx     # 네비게이션 바
├── hooks/                 # 커스텀 훅
│   └── useAuth.tsx        # Firebase 인증
├── lib/                   # 유틸리티
│   ├── firebase.ts        # Firebase 설정
│   └── utils.ts           # 유틸 함수
├── public/                # 정적 파일
│   ├── daeshin-logo.png  # 학교 로고
│   └── WordUp_list.csv   # 단어 데이터
└── types.ts               # TypeScript 타입
```

## 🔥 기술 스택

- **Frontend**: Next.js 14 (App Router), React 18, TypeScript
- **Backend**: Firebase (Authentication, Firestore)
- **Styling**: CSS Modules
- **Data**: PapaParse (CSV 파싱)

## 🎨 디자인

- Figma 스타일 UI
- 녹색 계열 (#2E7D66) 메인 컬러
- 반응형 디자인
- 부드러운 애니메이션

## 💰 포인트 시스템

| 활동 | 포인트 |
|-----|-------|
| 게임 완료 (쉬움) | +50P |
| 게임 완료 (보통) | +100P |
| 게임 완료 (어려움) | +200P |
| 칼럼 문제 정답 | +10P |
| 출석 체크 | +5P |

## 🔐 Firebase 설정

### Firestore 컬렉션

```
users/
  - email, name, points
  - purchasedGoods[]
  - attendance[]

goods/
  - name, price, stock
  - imageUrl, description

columns/
  - title, content, author
  - questions[]
```

## 🤝 기여

이 프로젝트는 대전대신고등학교 학생들의 어휘력 향상을 위해 제작되었습니다.

## 📄 라이선스

이 프로젝트는 교육 목적으로만 사용됩니다.

---

**Made with ❤️ for 대전대신고등학교**
