import { useAppDispatch, useAppSelector } from '@/store/hooks/hooks'
import { useGetAllJobsQuery } from '@/store/jobs/jobs.api'
import { setJobs } from '@/store/jobs/jobs.slice'
import { useEffect, useState } from 'react'
export function useJobs() {
	const dispatch = useAppDispatch()
	const allJobs = useAppSelector(state => state.jobs.jobs)
	const locFilter = useAppSelector(state => state.jobs.filterLocation)
	const titleFilter = useAppSelector(state => state.jobs.filterByTitle)
	const remoteFilter = useAppSelector(state => state.jobs.filterRemote)
	const [currentPage, setCurrentPage] = useState<number>(1)
	const { data, isLoading, error } = useGetAllJobsQuery({
		page: currentPage,
	})
	const handleNextPage = () => {
		setCurrentPage(prevPage => prevPage + 1)
		window.scrollTo({ top: 0, behavior: 'smooth' })
	}
	const handlePrevPage = () => {
		if (currentPage === 1) return
		setCurrentPage(prevPage => Math.max(prevPage - 1, 1))
		window.scrollTo({ top: 0, behavior: 'smooth' })
	}
	const visibleJobs = allJobs.filter(job => {
		const matchesLocation = locFilter === '' || job.location.includes(locFilter)
		const matchesTitle = titleFilter === '' || job.title.includes(titleFilter)
		const matchesRemote = !remoteFilter || job.remote === true
		return matchesLocation && matchesRemote && matchesTitle
	})

	useEffect(() => {
		if (data) {
			dispatch(setJobs(data.data))
		}
	}, [data, dispatch, data?.data])
	return {
		handleNextPage,
		handlePrevPage,
		isLoading,

		error,
		visibleJobs,
	}
}
