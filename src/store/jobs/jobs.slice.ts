import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { IJOB } from './jobs.types';

interface JobsState {
    jobs: IJOB[];
    filterLocation: string;
    filterRemote: boolean;
    loading: boolean;
    error: string | null;
}

const initialState: JobsState = {
    jobs: [],
    filterLocation: '',
    filterRemote: false,
    loading: false,
    error: null,
};

const jobsSlice = createSlice({
    name: 'jobs',
    initialState,
    reducers: {
        setJobs: (state, action: PayloadAction<IJOB[]>) => {
            state.jobs = action.payload;
        },
        setFilterByLocation: (state, action: PayloadAction<string>) => {
            state.filterLocation = action.payload;
        },
        setFilterByRemote: (state, action: PayloadAction<boolean>) => {
            state.filterRemote = action.payload;
        },
    },
});

export const { setJobs, setFilterByLocation, setFilterByRemote } = jobsSlice.actions;
export default jobsSlice.reducer;