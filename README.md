# 💌 Wedding Invitation

React와 TypeScript를 기반으로 제작하는 모바일 청첩장 웹 애플리케이션입니다.

기존 청첩장 제작 서비스의 정형화된 템플릿에서 벗어나,
직접 디자인과 기능을 구현하여 특별한 모바일 청첩장을 제작하는 것을 목표로 합니다.

모던 클래식(Modern Classic) 디자인을 기반으로
깔끔하고 고급스러운 사용자 인터페이스와 모바일 환경에 최적화된 사용자 경험을 제공합니다.

![Version](https://img.shields.io/badge/version-v0.4.3-B3A088)
![React](https://img.shields.io/badge/React-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white)
![Status](https://img.shields.io/badge/status-In_Development-orange)

---

## 1. 프로젝트 소개

### 프로젝트 개요

| 구분          | 내용                           |
| ------------- | ------------------------------ |
| 프로젝트명    | Wedding Invitation             |
| 프로젝트 유형 | 개인 프로젝트                  |
| 개발 목적     | 모바일 청첩장 직접 제작        |
| 디자인 콘셉트 | Modern Classic                 |
| 개발 환경     | React, TypeScript, Vite        |
| 지원 환경     | 모바일 및 데스크톱 웹 브라우저 |
| 현재 버전     | v0.3.3                         |
| 개발 상태     | 개발 진행 중                   |

### 개발 목표

- 모바일 환경에 최적화된 반응형 웹사이트 구현
- 직관적이고 편리한 사용자 인터페이스 제공
- 편지 봉투를 열어보는 인터랙티브한 사용자 경험 구현
- 컴포넌트 기반의 유지보수 가능한 프로젝트 구조 설계
- 예식 정보와 UI 로직을 분리하여 데이터 수정 편의성 확보
- 외부 API를 활용한 지도 및 청첩장 공유 기능 구현
- 이미지 최적화와 접근성을 고려한 웹사이트 제작

---

## 2. 주요 기능

### Envelope Introduction

- 편지 봉투를 클릭하거나 터치하여 청첩장 열기
- CSS 3D Transform을 활용한 봉투 열기 애니메이션
- 실링 왁스 및 편지 등장 효과
- 인트로 애니메이션 건너뛰기
- Session Storage를 활용한 방문 세션 관리
- 봉투 다시 열기

### Wedding Information

- 신랑 및 신부 이름 표시
- 결혼식 날짜, 시간 및 장소 안내
- 초대 문구 및 양가 혼주 정보 표시
- 오시는 길 바로가기

### Wedding Calendar

- 예식 날짜 기반 달력 자동 생성
- 결혼식 날짜 강조 표시
- D-day 자동 계산
- 예식일 이전 및 이후 날짜 표시

### Photo Gallery

- 웨딩 화보 스타일의 그리드 레이아웃
- 사진 클릭 시 확대 보기
- 모바일 터치 스와이프를 통한 사진 이동
- 이전 및 다음 사진 이동
- 키보드 방향키 지원
- 현재 사진 위치 및 전체 사진 개수 표시
- 이미지 로딩 실패 시 Placeholder 표시

### Background Music

- 배경 음악 재생 및 정지
- 반복 재생
- 음악 재생 상태에 따른 버튼 표시 변경
- 사용자 인터랙션 기반 음악 재생
- 음원 미등록 및 재생 실패 처리

### Contact Information

- 신랑 및 신부 연락처 팝업
- 양가 혼주 연락처 표시
- 전화 연결 (tel)
- 문자 메시지 연결 (sms)
- 연락처 미등록 상태 처리

### Wedding Location

- 예식장 이름 및 주소 표시
- 주소 복사
- Kakao Maps JavaScript API 연동
- 위도 및 경도 기반 지도 생성
- 예식장 위치 마커 표시
- CustomOverlay를 활용한 예식장 이름 표시
- 지도 확대 및 축소
- 예식장 중심 위치 복원
- SDK 중복 로딩 방지
- 지도 로딩 및 오류 상태 처리
- 지도 로딩 실패 시 재시도
- 대중교통 및 주차 안내

### Navigation

- 네이버지도 길찾기 앱 연결
- 카카오맵 공식 길찾기 URL 연결
- TMAP URL Scheme 기반 앱 연결
- 접속 기기별 연결 방식 구분
- URLSearchParams 기반 목적지 정보 인코딩
- 위도 및 경도 유효성 검사
- visibilitychange 기반 앱 실행 상태 추정
- 앱 연결 실패 시 대체 안내 표시
- 웹 지도 및 앱 설치 페이지 연결
- 모바일 반응형 내비게이션 버튼

### Account Information

- 신랑 측 및 신부 측 계좌번호 구분
- Accordion 방식의 접기 및 펼치기
- Clipboard API를 활용한 계좌번호 복사
- Clipboard API 미지원 환경에 대한 대체 복사 처리
- 계좌번호 미등록 상태 처리

### Share Invitation

### Share Invitation

- Kakao JavaScript SDK를 활용한 카카오톡 공유
- 기본 Feed 템플릿 기반 공유 메시지 구성
- 예식 정보 기반 공유 제목 및 설명 자동 생성
- 공유 전용 이미지 설정
- 모바일 및 PC 웹 링크 설정
- SDK 중복 로딩 및 중복 초기화 방지
- SRI 기반 외부 SDK 무결성 검증
- SDK 로딩 상태 및 오류 처리
- 공개 HTTPS 공유 URL 설정
- Web Share API를 활용한 일반 공유
- 공유 기능 미지원 환경에서 링크 복사
- 청첩장 URL 복사

### User Experience & Accessibility

- IntersectionObserver 기반 스크롤 애니메이션
- 작업 완료 및 오류 안내 Toast 메시지
- 팝업 실행 시 배경 스크롤 차단
- 팝업 종료 후 기존 스크롤 위치 복원
- ESC 키를 통한 팝업 종료
- 팝업 내부 키보드 포커스 관리
- 팝업 종료 후 포커스 복원
- prefers-reduced-motion 설정 지원
- 모바일 및 데스크톱 반응형 레이아웃

---

## 3. 기술 스택

| Category         | Technology                                 |
| ---------------- | ------------------------------------------ |
| Frontend         | React                                      |
| Language         | TypeScript                                 |
| Build Tool       | Vite                                       |
| Styling          | CSS3                                       |
| State Management | React Hooks                                |
| Animation        | CSS Animation, CSS Transition              |
| Browser API      | IntersectionObserver, Clipboard, Web Share |
| Storage          | Session Storage                            |
| Version Control  | Git, GitHub                                |
| IDE              | Visual Studio Code                         |
| Map              | Kakao Maps JavaScript SDK                  |
| Share            | Kakao JavaScript SDK 2.8.5                 |
| Security         | Subresource Integrity (SRI)                |

### Planned Technologies

| Category   | Technology                 | Status  |
| ---------- | -------------------------- | ------- |
| Map        | Kakao Maps JavaScript API  | Planned |
| Navigation | Kakao Map, Naver Map, TMAP | Planned |
| Share      | Kakao JavaScript SDK       | Planned |
| Deployment | Vercel                     | Planned |

현재 프로젝트는 별도의 백엔드 서버나 데이터베이스 없이
클라이언트 사이드에서 동작하도록 설계되었습니다.

---

## 4. 프로젝트 구조

```text
wedding-invitation/
├── public/
│   ├── photos/
│   └── music/
│
├── src/
│   ├── components/
│   │   ├── common/
│   │   │   ├── Heading.tsx
│   │   │   ├── Photo.tsx
│   │   │   ├── Toast.tsx
|   |   |   └── NavigationButtons.tsx
│   │   │
│   │   ├── sections/
│   │   │   ├── Hero.tsx
│   │   │   ├── Invitation.tsx
│   │   │   ├── Calendar.tsx
│   │   │   ├── Gallery.tsx
│   │   │   ├── Location.tsx
│   │   │   ├── Account.tsx
│   │   │   └── Footer.tsx
│   │   │
│   │   ├── modals/
│   │   │   ├── GalleryModal.tsx
│   │   │   └── ContactModal.tsx
│   │   │
│   │   ├── EnvelopeIntro.tsx
│   │   └── MusicPlayer.tsx
│   │
│   ├── hooks/
│   │   ├── useScrollReveal.ts
│   │   ├── useSwipe.ts
│   │   ├── useScrollLock.ts
│   │   ├── useModal.ts
│   │   ├── useToast.ts
│   │   └── useNavigation.ts
|   |
│   ├── utils/
│   │   ├── date.ts
│   │   ├── clipboard.ts
│   │   └── navigation.ts
|   |
│   ├── config/
│   │   └── wedding.ts
│   │
│   ├── types/
│   │   ├── wedding.ts
|   |   └── navigation.ts
│   │
│   ├── styles/
│   │   ├── global.css
│   │   ├── envelope.css
│   │   ├── sections.css
│   │   ├── gallery.css
│   │   ├── modal.css
│   │   ├── animations.css
|   |   └── navigation.css
│   │
│   ├── App.tsx
│   └── main.tsx
│
├── index.html
├── package.json
├── tsconfig.json
├── .gitignore
└── README.md
```

### Directory Description

| Directory           | Description                        |
| ------------------- | ---------------------------------- |
| public              | 이미지 및 음원 등 정적 리소스 관리 |
| components/common   | 공통 UI 컴포넌트                   |
| components/sections | 청첩장 본문 영역별 컴포넌트        |
| components/modals   | 갤러리 및 연락처 팝업              |
| hooks               | 재사용 가능한 기능 로직            |
| utils               | 날짜 계산 및 복사 관련 유틸리티    |
| config              | 예식 정보 및 콘텐츠 설정           |
| types               | TypeScript 타입 및 인터페이스      |
| styles              | 기능 및 영역별 CSS                 |

---

## 5. 애플리케이션 구조

```mermaid
flowchart TD
    Main[main.tsx] --> App[App.tsx]

    App --> Intro[EnvelopeIntro]
    App --> Page[Main Page]
    App --> Modals[Modals]
    App --> Toast[Toast]

    Page --> Music[MusicPlayer]
    Page --> Hero[Hero]
    Page --> Invitation[Invitation]
    Page --> Calendar[Calendar]
    Page --> Gallery[Gallery]
    Page --> Location[Location]
    Page --> Account[Account]
    Page --> Footer[Footer]

    Modals --> GalleryModal[GalleryModal]
    Modals --> ContactModal[ContactModal]
```

### 상태 관리

전역 상태 관리 라이브러리를 사용하지 않고,
React Hooks를 활용하여 필요한 상태를 관리합니다.

- App.tsx: 봉투 상태, 갤러리 선택 상태, 연락처 팝업 상태
- MusicPlayer.tsx: 음악 재생 상태
- Photo.tsx: 이미지 로딩 실패 상태
- useToast.ts: 토스트 메시지 및 타이머 상태

여러 컴포넌트에서 공유해야 하는 상태는 상위 컴포넌트에서 관리하고,
개별 컴포넌트에서만 사용하는 상태는 해당 컴포넌트 내부에서 관리합니다.

---

## 6. Custom Hooks

| Hook            | Description                                     |
| --------------- | ----------------------------------------------- |
| useScrollReveal | 화면 진입 시 콘텐츠 등장 애니메이션 제어        |
| useSwipe        | 터치 좌표를 기반으로 좌우 스와이프 감지         |
| useScrollLock   | 인트로 및 팝업 활성화 시 배경 스크롤 차단       |
| useModal        | 팝업 키보드 이벤트 및 포커스 관리               |
| useToast        | 토스트 메시지 표시 및 자동 종료 처리            |
| useNavigation   | 지도 앱 실행 및 기기별 연결, 대체 링크 관리     |
| useKakaoShare   | 카카오 SDK 초기화 상태 및 공유 메시지 실행 관리 |

### 설계 목적

- UI 컴포넌트와 기능 로직의 책임 분리
- 중복 코드 제거
- 컴포넌트 간 로직 재사용
- 코드 가독성 및 유지보수성 향상

---

## 7. Getting Started

### Prerequisites

프로젝트 실행을 위해 다음 환경이 필요합니다.

- Node.js (22 LTS 기준 권장)
- npm
- Git (선택)
- Visual Studio Code 또는 기타 코드 편집기

설치된 버전을 확인합니다.

```bash
node -v
npm -v
git --version
```

### Installation

프로젝트 루트 디렉터리에서 의존성을 설치합니다.

```bash
npm install
```

### Development Server

```bash
npm run dev
```

브라우저에서 다음 주소로 접속합니다.

```text
http://localhost:5173
```

포트가 이미 사용 중인 경우 터미널에 표시되는 주소로 접속합니다.

### Mobile Device Testing

PC와 모바일 기기를 동일한 네트워크에 연결한 후
다음 명령어를 실행합니다.

```bash
npm run dev -- --host 0.0.0.0
```

터미널에 표시되는 Network 주소로 모바일 기기에서 접속합니다.

### Production Build

```bash
npm run build
```

빌드 결과물은 dist 디렉터리에 생성됩니다.

### Preview Production Build

```bash
npm run preview
```

빌드된 결과물을 로컬 환경에서 확인합니다.

---

## 8. Configuration

예식 정보는 다음 설정 파일에서 관리합니다.

```text
src/config/wedding.ts
```

### Basic Wedding Information

```typescript
export const wedding: WeddingConfig = {
  groom: "김신랑",
  bride: "이신부",

  initials: "G & B",

  date: "2027-05-15",
  time: "오후 12시",

  venue: "○○ 웨딩홀",
  hall: "3층 그랜드홀",
  address: "예식장 주소 입력 예정",

  // 기타 설정
};
```

위 정보는 개발을 위한 예시 데이터입니다.

날짜는 YYYY-MM-DD 형식으로 입력하며,
달력 및 D-day는 입력한 날짜를 기준으로 계산됩니다.

### Wedding Photos

웨딩 사진을 다음 경로에 추가합니다.

```text
public/photos/
├── main.jpg
├── 01.jpg
├── 02.jpg
├── 03.jpg
├── 04.jpg
├── 05.jpg
├── 06.jpg
└── ending.jpg
```

설정 파일에서 이미지 경로를 수정합니다.

```typescript
heroPhoto: '/photos/main.jpg',

endingPhoto: '/photos/ending.jpg',

gallery: [
  '/photos/01.jpg',
  '/photos/02.jpg',
  '/photos/03.jpg',
  '/photos/04.jpg',
  '/photos/05.jpg',
  '/photos/06.jpg',
],
```

이미지가 등록되지 않았거나 로딩에 실패하면
Placeholder 이미지 영역이 표시됩니다.

### Background Music

사용 권한이 확보된 음원 파일을 다음 경로에 추가합니다.

```text
public/music/wedding.mp3
```

설정 파일에 음원 경로를 입력합니다.

```typescript
music: '/music/wedding.mp3',
```

사용자의 의사와 모바일 브라우저의 자동 재생 정책을 고려하여
배경 음악은 자동 재생하지 않습니다.

### Contact Information

```typescript
contacts: {
  groom: [
    {
      role: '신랑',
      name: '김신랑',
      phone: '',
    },
  ],

  bride: [
    {
      role: '신부',
      name: '이신부',
      phone: '',
    },
  ],
},
```

### Account Information

```typescript
accounts: {
  groom: [
    {
      role: '신랑',
      name: '김신랑',
      bank: '○○은행',
      number: '',
    },
  ],

  bride: [
    {
      role: '신부',
      name: '이신부',
      bank: '○○은행',
      number: '',
    },
  ],
},
```

실제 전화번호와 계좌번호는 공개 저장소에 커밋하지 않도록 주의합니다.

### Kakao Maps API

카카오맵 JavaScript SDK를 사용하여
예식장 위치를 지도에 표시합니다.

카카오디벨로퍼스에서 애플리케이션을 생성하고
카카오맵 API 활성화 및 JavaScript SDK 도메인을 설정합니다.

프로젝트 루트에 `.env.local` 파일을 생성합니다.

```env
VITE_KAKAO_MAP_KEY=YOUR_JAVASCRIPT_KEY
```

개발 환경의 SDK 허용 도메인은 다음과 같습니다.

```text
http://localhost:5173
```

예식장 좌표는 `src/config/wedding.ts`에서 관리합니다.

```typescript
location: {
  latitude: 37.5665,
  longitude: 126.9780,
  level: 4,
},
```

위 좌표는 개발용 예시이며 실제 예식장 좌표로 변경해야 합니다.

환경변수 변경 후에는 Vite 개발 서버를 재시작해야 합니다.

VITE\_ 환경변수는 클라이언트에 노출되므로
서버용 비밀키를 입력하지 않습니다.

### Kakao Talk Share

카카오 JavaScript SDK를 활용하여
카카오톡 공유 메시지를 구성합니다.

프로젝트 루트의 `.env.local` 파일에
다음 환경변수를 설정합니다.

```env
VITE_KAKAO_SHARE_KEY=YOUR_JAVASCRIPT_KEY
VITE_SITE_URL=
```

실제 공유 테스트를 위해서는 외부에서 접근 가능한
HTTPS 주소를 VITE_SITE_URL에 설정해야 합니다.

카카오디벨로퍼스에서 다음 설정을 확인합니다.

- JavaScript SDK 허용 도메인
- 제품 링크 관리의 웹 도메인

공유 메시지는 `src/config/wedding.ts`의
share 속성에서 관리합니다.

```typescript
share: {
  title: '',
  description: '',
  image: '/photos/share.jpg',
  imageWidth: 1200,
  imageHeight: 900,
  buttonTitle: '청첩장 보기',
},
```

제목과 설명이 비어 있는 경우
기존 예식 정보를 이용해 자동 생성합니다.

공유 이미지는 외부에서 접근 가능한
HTTPS 이미지 URL이어야 합니다.

현재 SDK 버전은 2.8.5이며
버전 변경 시 SRI 해시도 함께 변경해야 합니다.

---

## 9. Design System

### Design Concept

Modern Classic

따뜻한 아이보리 배경과 차콜 컬러를 중심으로
은은한 샴페인 골드 컬러를 사용하여
깔끔하고 고급스러운 분위기를 표현합니다.

### Color Palette

| Color  | HEX     | Usage               |
| ------ | ------- | ------------------- |
| Paper  | #FDFBF8 | 기본 배경           |
| Tinted | #F3EEE7 | 섹션 강조 배경      |
| Ink    | #302D29 | 주요 텍스트         |
| Muted  | #756D64 | 보조 텍스트         |
| Accent | #80694F | 강조 텍스트 및 버튼 |
| Gold   | #B3A088 | 장식 요소           |
| Line   | #E4DCD1 | 구분선 및 테두리    |

### Typography

- Heading: Noto Serif KR, Nanum Myeongjo, Georgia
- Body: Pretendard, Apple SD Gothic Neo, Malgun Gothic

현재는 CSS에 글꼴 우선순위를 지정한 상태이며,
해당 글꼴이 설치되지 않은 환경에서는 대체 글꼴을 사용합니다.

### Layout

- Mobile First
- Responsive Web Design
- 콘텐츠 최대 너비 480px
- 콘텐츠 중심의 세로 스크롤 레이아웃
- 충분한 여백과 가독성을 고려한 정보 배치

### Animation

- Envelope Opening
- Hero Arrival
- Scroll Reveal
- Gallery Photo Transition
- Modal Transition
- Music Button Animation
- Toast Transition

애니메이션은 콘텐츠의 가독성을 해치지 않는 범위에서 적용하며,
시스템의 동작 줄이기 설정을 고려합니다.

---

## 10. Version History

| Version | Description                                                   |
| ------- | ------------------------------------------------------------- |
| v0.1    | 초기 프로젝트 구축 및 기본 청첩장 기능 구현                   |
| v0.2    | 모던 클래식 디자인 및 봉투 애니메이션 개선                    |
| v0.3.1  | 스크롤 애니메이션 및 갤러리 스와이프 구현                     |
| v0.3.2  | 배경 음악, 연락처 팝업, Toast 및 접근성 개선                  |
| v0.3.3  | 컴포넌트, Custom Hook, 유틸리티 및 CSS 분리                   |
| v0.4.1  | 카카오맵 SDK 연동, 예식장 마커 및 지도 제어, 환경변수 설정    |
| v0.4.2  | 네이버지도, 카카오맵, 티맵 연결 및 앱 실행 예외 처리          |
| v0.4.3  | 카카오톡 공유 SDK 연동, Feed 템플릿, 공유 이미지 및 오류 처리 |

---

## 11. Development Roadmap

### v0.1 - Initial Development

- [x] React + TypeScript 프로젝트 구축
- [x] 모바일 반응형 레이아웃
- [x] 봉투 인트로
- [x] 청첩장 기본 화면 구현
- [x] 달력 및 D-day
- [x] 계좌번호 및 링크 복사

### v0.2 - Design Enhancement

- [x] 모던 클래식 디자인 적용
- [x] 봉투 및 실링 왁스 디자인 개선
- [x] 봉투 열기 애니메이션 개선
- [x] 갤러리 레이아웃 개선
- [x] 글꼴, 색상 및 여백 개선

### v0.3 - Interaction & Refactoring

- [x] 스크롤 애니메이션
- [x] 갤러리 스와이프
- [x] 갤러리 키보드 이벤트
- [x] 팝업 스크롤 제어
- [x] 배경 음악 재생 및 정지
- [x] 연락처 팝업
- [x] Toast 메시지
- [x] 컴포넌트 분리
- [x] Custom Hook 분리
- [x] 유틸리티 및 타입 분리
- [x] CSS 파일 분리
- [x] 리팩토링 회귀 테스트 완료

### v0.4 - External API Integration

- [x] Kakao Maps JavaScript API 연동
- [x] 예식장 지도 및 마커 표시
- [x] 환경변수 관리
- [x] SDK 로딩 및 오류 처리
- [x] 실제 API 키를 이용한 지도 테스트
- [x] 네이버지도 연결
- [x] 카카오맵 연결
- [x] TMAP 연결
- [x] 접속 기기별 지도 연결 처리
- [x] 앱 실행 실패 시 대체 연결 처리
- [ ] 실제 모바일 기기 내비게이션 테스트
- [x] Kakao JavaScript SDK 연동
- [x] 카카오톡 공유 메시지 구성
- [ ] 실제 카카오톡 공유 테스트
- [ ] 실제 공유 이미지 표시 확인
- [ ] 배포 환경 도메인 설정

### v0.5 - Wedding Contents

- [ ] 실제 예식 정보 적용
- [ ] 실제 웨딩 사진 적용
- [ ] 초대 문구 확정
- [ ] 배경 음악 적용
- [ ] 교통편 및 주차 정보 적용
- [ ] 연락처 및 계좌번호 적용

### v0.6 - Optimization & Testing

- [ ] 이미지 압축 및 최적화
- [ ] 웹폰트 최적화
- [ ] 초기 로딩 속도 개선
- [ ] 모바일 브라우저 호환성 테스트
- [ ] 카카오톡 인앱 브라우저 테스트
- [ ] 접근성 검토
- [ ] 전체 기능 회귀 테스트

### v1.0 - Release

- [ ] Vercel 배포
- [ ] HTTPS 접속 확인
- [ ] Open Graph 메타 태그 적용
- [ ] 공유 이미지 및 썸네일 적용
- [ ] 실제 모바일 기기 최종 테스트
- [ ] 청첩장 최종 공개

---

## 12. Testing Checklist

### Functional Testing

- [ ] 봉투 열기 및 바로 보기
- [ ] 봉투 다시 열기
- [ ] 스크롤 애니메이션
- [ ] 달력 및 D-day 표시
- [ ] 갤러리 사진 확대
- [ ] 갤러리 좌우 스와이프
- [ ] 키보드 방향키 및 ESC 키 동작
- [ ] 배경 음악 재생 및 정지
- [ ] 연락처 팝업
- [ ] 전화 및 문자 연결
- [ ] 팝업 실행 중 배경 스크롤 차단
- [ ] 팝업 종료 후 스크롤 위치 복원
- [ ] 계좌번호 복사
- [ ] Toast 메시지 표시
- [ ] 청첩장 공유 및 링크 복사
- [ ] TypeScript 타입 검사 및 빌드

### Browser Compatibility

- [ ] Chrome (Desktop)
- [ ] Edge (Desktop)
- [ ] Chrome (Android)
- [ ] Samsung Internet
- [ ] Safari (iOS)
- [ ] KakaoTalk In-App Browser

---

## 13. Troubleshooting

### 봉투 인트로가 표시되지 않는 경우

봉투 열기 기록은 Session Storage에 저장됩니다.

브라우저 개발자 도구의 Console에서
다음 명령어를 실행하여 초기화할 수 있습니다.

```javascript
sessionStorage.removeItem("wedding-open");
location.reload();
```

청첩장 하단의 봉투 다시 열기 버튼을 이용할 수도 있습니다.

### 이미지가 표시되지 않는 경우

- public/photos 디렉터리에 이미지가 존재하는지 확인
- config/wedding.ts의 이미지 경로 확인
- 파일 확장자 및 대소문자 확인

### 배경 음악이 재생되지 않는 경우

- public/music 디렉터리에 음원이 존재하는지 확인
- config/wedding.ts의 music 경로 확인
- 지원되는 음원 파일 형식인지 확인
- 음악 재생 버튼을 직접 클릭했는지 확인

### 모바일에서 개발 서버에 접속할 수 없는 경우

- PC와 모바일 기기가 동일한 네트워크에 연결되어 있는지 확인
- --host 옵션을 포함하여 개발 서버를 실행했는지 확인
- PC 방화벽에서 개발 서버 포트가 차단되어 있지 않은지 확인

### 계좌번호 또는 링크 복사가 실패하는 경우

Clipboard API는 브라우저의 보안 정책에 따라
HTTPS 또는 localhost 환경에서 주로 사용됩니다.

대체 복사 기능을 지원하지만,
일부 모바일 브라우저에서는 복사가 제한될 수 있습니다.

### 지도 앱이 실행되지 않는 경우

- 해당 지도 앱이 설치되어 있는지 확인
- 최신 버전의 지도 앱을 사용하는지 확인
- 브라우저의 외부 앱 실행 제한 여부 확인
- 목적지 이름 및 위도, 경도 확인
- 대체 웹 지도 링크 이용
- 카카오톡 인앱 브라우저에서 실행되지 않는 경우
  외부 브라우저로 다시 접속

웹 환경에서는 앱 설치 여부를 정확하게
확인할 수 없으므로 앱 실행 상태를 추정하고
대체 연결 방법을 제공합니다.

---

## 14. Privacy & Security

본 프로젝트에는 실제 배포 시 개인정보가 포함될 수 있습니다.

- 신랑 및 신부 이름
- 양가 혼주 정보
- 전화번호
- 계좌번호
- 웨딩 사진
- 예식 장소 및 일정

따라서 실제 배포 전 다음 사항을 고려합니다.

- GitHub 저장소의 공개 여부 확인
- 공개 저장소에는 실제 개인정보를 커밋하지 않기
- 개인정보가 포함된 파일 및 이미지 관리
- 민감한 인증키 및 서버용 비밀키의 소스코드 노출 방지
- 외부 API의 허용 도메인 및 사용 권한 설정
- 검색엔진 노출 방지를 위한 noindex, nofollow 설정
- 저작권 및 사용 권한이 확보된 이미지와 음원 사용
- HTTPS 기반 배포 환경 사용

noindex, nofollow는 검색엔진에 대한 요청이며,
웹사이트 접근 자체를 제한하지 않습니다.

또한 프론트엔드 코드에 포함된 정보는
배포된 웹사이트를 통해 외부에서 확인할 수 있습니다.
비공개 GitHub 저장소나 환경변수만으로
클라이언트에 전달되는 개인정보를 보호할 수는 없습니다.

---

## 15. License

본 프로젝트의 라이선스는 현재 별도로 지정하지 않았습니다.

프로젝트에 사용되는 웨딩 사진, 음원 및 기타 리소스의
저작권은 각 권리자에게 있습니다.

---

## 16. Author

Personal Wedding Invitation Project

Designed and developed with React & TypeScript.

Made with Love.
