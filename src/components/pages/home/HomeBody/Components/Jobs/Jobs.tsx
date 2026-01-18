'use client'

import { useEffect,useState } from 'react'
import { useGetAllJobsQuery } from '@/store/jobs/jobs.api'
import { setJobs } from '@/store/jobs/jobs.slice'
import { JobItem } from './JobItem'
import { useAppSelector, useAppDispatch } from '@/store/hooks/hooks'
export function Jobs() {
	const dispatch = useAppDispatch()
	const allJobs = useAppSelector(state => state.jobs.jobs);
const locFilter = useAppSelector(state => state.jobs.filterLocation);
const remoteFilter = useAppSelector(state => state.jobs.filterRemote);
	const [currentPage , setCurrentPage] = useState<number>(1);
	const { data, isLoading, error } = useGetAllJobsQuery({
		page: currentPage,	
	})
	const handleNextPage = () => {
		setCurrentPage((prevPage) => prevPage + 1);
		window.scrollTo({ top: 0, behavior: 'smooth' });
	}
	const handlePrevPage = () => {
		if(currentPage === 1) return;
		setCurrentPage((prevPage) => Math.max(prevPage - 1, 1));
		window.scrollTo({ top: 0, behavior: 'smooth' });
	}
	const visibleJobs = allJobs.filter(job => {
    const matchesLocation = locFilter === '' || job.location.includes(locFilter);
    const matchesRemote = !remoteFilter || job.remote === true;
    return matchesLocation && matchesRemote;
});

	useEffect(() => {
		if (data) {
			dispatch(setJobs(data.data))
		}
	}, [data, dispatch, data?.data])

	if (isLoading) return <div>Loading...</div>
	if (error) return <div>Error loading jobs.</div>


	return (
    <div>
    <span className='relative bottom-6'>{visibleJobs.length} - jobs found</span>
		<div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
			{visibleJobs.map((job) => (
				<JobItem key={job.slug} job={job} />
			))}
		</div>
		<div className="flex justify-between mt-4">
			<button onClick={handlePrevPage}>Previous</button>
			<button onClick={handleNextPage}>Next</button>
		</div>
    </div>
	)
}
