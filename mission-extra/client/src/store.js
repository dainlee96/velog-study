import { createStore, applyMiddleware, combineReducers } from 'redux';
import penderMiddleware, { penderReducer } from 'redux-pender';
import { helloReducer } from './App.jsx';

const rootReducer = combineReducers({
  hello: helloReducer,
  pender: penderReducer,
});

const pm = typeof penderMiddleware === 'function' ? penderMiddleware : penderMiddleware.default;

const store = createStore(rootReducer, applyMiddleware(pm()));

export default store;
