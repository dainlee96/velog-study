# 🚀 Velog Blog Study Project

본 프로젝트는 벨로그(Velog) 블로그 시스템의 구조를 연구하고, 서로 다른 두 가지 풀스택 기술 조합을 통해 현대적인 웹 애플리케이션의 데이터 통신 및 상태 관리 방식을 학습하기 위해 제작되었습니다.

---

## 🏗️ Mission Architecture

이 프로젝트는 두 가지 독립된 개발 환경으로 구성되어 있어, 동일한 기능을 구현함에 있어 기술 스택이 주는 차이점을 직접 비교해볼 수 있습니다.

### 1️⃣ Mission Basic: GraphQL & Apollo
**"데이터 효율성과 선언적 프로그래밍의 조화"**
- **Tech Setup:** React 18+ / Apollo Client / Apollo Server / GraphQL
- **Key Point:** 필요한 데이터만 타입 기반으로 요청하는 효율적 통신 방식 연구

### 2️⃣ Mission Extra: REST API & Redux-pender
**"전통적 RESTful 구조와 고도화된 비동기 상태 관리"**
- **Tech Setup:** React / Redux / axios / Redux-pender / Koa
- **Key Point:** 전통적 REST API와 리덕스 미들웨어를 이용한 비동기 상태 관리 연구

---

## 📂 Project Structure

```text
/velog
├── 📁 mission-basic        # GraphQL 기반 미션 폴더
│   ├── client/             # 프론트엔드 (Apollo Client)
│   └── server/             # 백엔드 (Apollo Server)
├── 📁 mission-extra        # REST API 기반 미션 폴더
│   ├── client/             # 프론트엔드 (Redux-pender)
│   └── server/             # 백엔드 (Koa REST server)
└── 📁 original-velog       # 분석용 원본 Velog 소스 코드 모음
    ├── velog-client-master/
    ├── velog-server-master/
    └── velog-master/
```

---

## 🛠️ Getting Started (실행 방법)

### 1. 전제 조건
- Node.js (v18+) 및 npm 필수 설치

### 2. 프로젝트 통합 실행 및 포트 가이드

| 프로젝트 | 폴더 위치 | 역할 | 명령어 | 기본 포트 |
| :--- | :--- | :--- | :--- | :--- |
| **Basic** | `mission-basic/server` | Backend | `node index.js` | 4002 |
| | `mission-basic/client` | Frontend | `npm run dev` | 5174 |
| **Extra** | `mission-extra/server` | Backend | `node index.js` | 4001 |
| | `mission-extra/client` | Frontend | `npm run dev` | 5173 |

---

## 📊 Technical Comparison

| 비교 항목 | REST API (Extra) | GraphQL (Basic) |
| :--- | :--- | :--- |
| **통신 방식** | 다수의 Endpoint (`/api/hello`) | 단일 Endpoint (`/`) |
| **비동기 관리** | Redux-pender (자동 상태 관리) | Apollo useQuery (데이터 동기화) |
| **특징** | 구조가 직관적이고 상태 제어가 세밀함 | 유연한 데이터 요청 및 무효화 기능 |

---

## 🛠️ Troubleshooting (문제 해결)

### 1. "EADDRINUSE" (이미 사용 중인 포트) 에러가 날 때
이전에 실행했던 서버 프로세스가 정상 종료되지 않았을 가능성이 큽니다. 아래 명령어로 포트를 초기화해주세요.
```bash
# 맥 기준 4002번 포트 프로세스 종료
lsof -ti:4002 | xargs kill -9
```

### 2. 흰 화면(Blank Page)만 보일 때
- 백엔드 서버가 먼저 정상적으로 켜져 있는지 확인하세요.
- Vite 캐시 문제일 수 있으니 `npm run dev -- --force` 를 시도해 보세요.
