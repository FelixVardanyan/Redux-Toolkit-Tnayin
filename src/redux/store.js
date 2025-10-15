import {configureStore} from '@reduxjs/toolkit'

import logger from 'redux-logger'

import {rootReducer} from './reducer'



export const store = configureStore({
    reducer: rootReducer,
    middleware: (getDefaultMiddleware) =>{
       if (process.env.NODE_ENV === 'development') {
        return getDefaultMiddleware().concat(logger)
       }
       return getDefaultMiddleware()
    }
})