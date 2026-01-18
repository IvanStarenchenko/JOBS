'use client'

import { useJobs } from '@/hooks/useJobs'
import JobItem from './JobItem'
export function Jobs() {
	const { handleNextPage, handlePrevPage, isLoading, error, visibleJobs } =
		useJobs()

	if (isLoading) return <div>Loading...</div>
	if (error) return <div>Error loading jobs.</div>

	return (
		<div>
			<span className='relative bottom-4 font-bold text-blue-500'>
				{visibleJobs.length} - jobs found
			</span>
			<div className='grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3'>
				{visibleJobs.map(job => (
					<JobItem key={job.slug} job={job} />
				))}
			</div>
			<div className='flex justify-between mt-4'>
				<button
					className='p-3 border-2 rounded-xl font-bold'
					onClick={handlePrevPage}
				>
					Previous
				</button>
				<button
					className='p-3 border-2 rounded-xl font-bold'
					onClick={handleNextPage}
				>
					Next
				</button>
			</div>
		</div>
	)
}
