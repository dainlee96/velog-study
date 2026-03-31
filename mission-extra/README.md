# 🍔 Mission Extra: REST API & Redux-pender Project

이 프로젝트는 **REST API**와 **Koa** 서버, 그리고 **Redux-pender**를 통한 고도화된 비동기 상태 관리 기법을 학습하기 위해 제작된 프로젝트입니다.

## 🛠️ Tech Stack
- **Frontend:** React, Redux, Redux-pender, axios
- **Backend:** Node.js, Koa, @koa/router
- **Data Format:** JSON (REST API)

## 🏗️ Folder Structure
- `/client`: Redux Store 설정, `redux-pender` 미들웨어, 비동기 Action/Reducer 구현
- `/server`: Koa 기반 라우팅 및 RESTful API 엔드포인트 세팅

## 🚀 How to Run
1. **Backend:** `cd server && node index.js` (Port: 4001)
2. **Frontend:** `cd client && npm install && npm run dev` (Port: 5173)

## 💡 Key Learning Point
- **Promise Middleware:** `redux-pender`를 이용해 비동기 통신의 Pending/Success/Failure 상태를 자동으로 처리하는 방법
- **Action/Reducer Pattern:** `redux-actions`를 활용하여 가독성 좋은 리듀서를 작성하는 방식
