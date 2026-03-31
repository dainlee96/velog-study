# 🍱 Mission Basic: GraphQL & Apollo Project

이 프로젝트는 **GraphQL**과 **Apollo Client/Server**를 활용하여 데이터 효율성과 선언적 프로그래밍을 학습하기 위해 제작된 Hello World 프로젝트입니다.

## 🛠️ Tech Stack
- **Frontend:** React 18+, Vite, Apollo Client
- **Backend:** Node.js, Apollo Server
- **Data Format:** GraphQL

## 🏗️ Folder Structure
- `/client`: Apollo Provider 설정 및 `useQuery` 기반 데이터 패칭 구현
- `/server`: GraphQL Schema(`typeDefs`)와 리졸버(`resolvers`) 설정

## 🚀 How to Run
1. **Backend:** `cd server && node index.js` (Port: 4002)
2. **Frontend:** `cd client && npm install && npm run dev` (Port: 5174)

## 💡 Key Learning Point
- **Named Query:** `gql` 문법을 사용하여 필요한 필드만 요청하는 방식
- **Apollo Cache:** 서버 데이터를 수동으로 관리하지 않아도 자동으로 캐싱되는 원리
