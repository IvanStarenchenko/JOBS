import { configureStore } from '@reduxjs/toolkit'
import { jobsApi } from './jobs/jobs.api'
import jobsReducer from './jobs/jobs.slice'

export const store = configureStore({
	reducer: {
		jobs: jobsReducer, 
		[jobsApi.reducerPath]: jobsApi.reducer,
	},
	middleware: getDefaultMiddleware =>
		getDefaultMiddleware().concat(jobsApi.middleware),
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
