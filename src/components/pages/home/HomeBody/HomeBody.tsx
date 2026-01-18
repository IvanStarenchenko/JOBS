import { Filter } from './Components/Filter/Filter'
import { Jobs } from './Components/Jobs/Jobs'
export function HomeBody() {
	return (
		<div className='flex items-start justify-between mt-12.5'>
			<Filter />
			<Jobs />
		</div>
	)
}
