import {configureStore} from '@reduxjs/toolkit'
import authReducer from './AuthSlice/AuthSlice'
import animeReducer from './AnimeSlice/AnimeSlice'
export const store = configureStore({
    reducer: {
        auth: authReducer ,
        anime: animeReducer,
    }
})