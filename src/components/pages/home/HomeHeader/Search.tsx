import { CiSearch } from 'react-icons/ci'

export function Search() {
	return (
		<div className="relative w-full my-7.5">
			<CiSearch
				className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
				size={20}
			/>

			<input
				type="text"
				placeholder="Search by job title or company..."
				className="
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
				"
			/>
		</div>
	)
}
