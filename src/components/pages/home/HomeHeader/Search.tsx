import { useAppDispatch, useAppSelector } from '@/store/hooks/hooks'
import { setFilterByTitle } from '@/store/jobs/jobs.slice'
import { useRef } from 'react'
import { CiSearch } from 'react-icons/ci'
export function Search() {
	const dispatch = useAppDispatch()
	const filterByTitle = useAppSelector(state => state.jobs.filterByTitle)
	const inputRef = useRef<HTMLInputElement>(null)
	const value = filterByTitle
	return (
		<div className='relative w-full my-7.5'>
			<CiSearch
				className='absolute left-4 top-1/2 -translate-y-1/2 text-gray-400'
				size={20}
			/>

			<input
				type='text'
				placeholder='Search by job title or company...'
				value={value}
				onChange={e => {
					dispatch(setFilterByTitle(e.target.value))
				}}
				className='
					w-full
					h-12
					rounded-xl
					border
					border-gray-200
					bg-white
					pl-11
					pr-4
					text-sm
					text-gray-900
					placeholder:text-gray-400
					focus:outline-none
					focus:ring-2
					focus:ring-gray-200
				'
			/>
		</div>
	)
}
