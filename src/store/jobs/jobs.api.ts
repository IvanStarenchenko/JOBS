// src/store/jobs/jobs.api.ts
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import type { JobsResponse, IJOB } from './jobs.types'

export const jobsApi = createApi({
  reducerPath: 'jobsApi',
  baseQuery: fetchBaseQuery({
    baseUrl: 'https://cors-anywhere.herokuapp.com/https://arbeitnow.com/api/job-board-api', 
  }),
  endpoints: builder => ({
    getAllJobs: builder.query<JobsResponse, { page?: number; search?: string}>({
      query: ({ page = 1, search = ''}) => `?page=${page}&search=${search}`,
    }),

    getJobBySlug: builder.query<IJOB | undefined, string>({
      query: () => '', 
      transformResponse: (response: JobsResponse, _, slug) =>
        response.data.find(job => job.slug === slug),
    }),
  }),
})

export const { useGetAllJobsQuery, useGetJobBySlugQuery } = jobsApi
