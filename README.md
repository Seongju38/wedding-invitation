# 모바일 청첩장 v0.1

React + TypeScript + Vite. 별도 서버 없이 실행되는 초기 버전입니다.

## 실행
1. Node.js 22 LTS 및 VS Code 설치
2. 압축을 풀고 wedding-invitation 폴더를 VS Code에서 열기
3. 터미널에서 `npm install` 실행
4. `npm run dev` 실행 후 터미널에 표시되는 주소 열기
5. 같은 Wi-Fi의 휴대폰에서 확인하려면 `npm run dev -- --host 0.0.0.0` 실행 후 Network 주소 열기 (방화벽 허용 필요).

## 수정
- `src/wedding.ts`: 이름, 이니셜, 날짜(YYYY-MM-DD), 장소, 문구, 계좌, 지도 URL, 음악 URL.
- `public/photos/`: 사진 저장. 예: hero.jpg → heroPhoto: '/photos/hero.jpg', gallery: ['/photos/01.jpg'].
- `src/style.css`: 색상, 여백, 봉투 애니메이션.
- `src/main.tsx`: 화면 및 동작.

## 현재 범위
봉투 클릭/터치, 세션 내 재방문 시 생략, 바로 보기, 다시 열기, 달력 및 한국시간 D-day, 갤러리 확대, 계좌 접기, 정보 입력 후 복사, 브라우저 기본 공유/링크 복사. 지도는 URL 입력 후 외부 링크로 연결. 음악은 음원 경로 입력 후 수동 재생. 카카오톡 전용 SDK, 실제 지도 표시, 스와이프, 전화 연락은 미구현. 사진과 예식 정보는 예시이며 배포 전 교체 필요. DEMO 문구도 실제 공개 전 제거.

`npm run build`로 빌드, `npm run preview`로 빌드 확인. 실제 기기와 카카오톡 인앱 브라우저 검증 필요. noindex는 검색 노출을 줄이는 요청일 뿐 접근 제한이 아닙니다. 계좌/연락처 등 개인정보가 포함된 소스는 공개 저장소에 올리지 말고, 공개 URL 자체도 접근 제한이 없다는 점을 고려하세요.
