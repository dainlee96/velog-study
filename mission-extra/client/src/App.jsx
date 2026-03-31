import React, { useEffect } from 'react';
import { connect } from 'react-redux';
import axios from 'axios';
import { createAction, handleActions } from 'redux-actions';
import { pender } from 'redux-pender';
import './App.css';

// ACTION TYPE
const FETCH_HELLO = 'hello/FETCH_HELLO';

// ACTION CREATOR
export const fetchHello = () => ({
  type: FETCH_HELLO,
  payload: axios.get('http://localhost:4001/api/hello'),
});

// REDUCER
const initialState = {
  data: null,
};

export const helloReducer = handleActions(
  {
    ...pender({
      type: FETCH_HELLO,
      onSuccess: (state, action) => ({
        ...state,
        data: action.payload.data,
      }),
    }),
  },
  initialState
);

function App({ data, isLoading, fetchHelloData }) {
  useEffect(() => {
    fetchHelloData();
  }, [fetchHelloData]);

  return (
    <div className="App">
      <header className="App-header">
        {isLoading ? (
          <p>Loading...</p>
        ) : (
          <>
            <h1>{data ? data.message : 'No data'}</h1>
            <h2>React + axios + Redux-pender (클라이언트)</h2>
            <h2>Koa + REST API (서버)</h2>
            <p>This is a Hello World example for the extra mission.</p>
          </>
        )}
      </header>
    </div>
  );
}

export default connect(
  (state) => ({
    data: state.hello.data,
    isLoading: state.pender.pending[FETCH_HELLO],
  }),
  (dispatch) => ({
    fetchHelloData: () => dispatch(fetchHello()),
  })
)(App);
