import { configureStore } from '@reduxjs/toolkit'
// import counterReducer from './Counter/CounterData'
// import todoReducer from './Counter/todoslice';
import cartReducer from './Counter/Cartslice'

export const store = configureStore({
  reducer: {
    // counter: counterReducer,
    // todos: todoReducer,
    cart: cartReducer
  },
})

// import { configureStore } from '@reduxjs/toolkit';
// import todoReducer from './Counter/todoslice';

// export const store = configureStore({
//   reducer: {
//     todos: todoReducer,
//   },
// });
