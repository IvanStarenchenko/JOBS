import { HomeBody } from './HomeBody/HomeBody'
import { HomeTop } from './HomeHeader/HomeHeader'
export function Home() {
	return (
		<div className='p-7.5'>
			<HomeTop />
			<HomeBody />
		</div>
	)
}
