'use client'
import { useAppDispatch, useAppSelector } from "@/store/hooks/hooks"
import { setFilterByRemote, setFilterByLocation } from "@/store/jobs/jobs.slice"

const locations = [
    'All Locations', // Добавил в массив для корректной работы условия
    'Karlsruhe',
    'Weingarten',
    'Hamburg',
    'Berlin',
    'Gütersloh',
    'Dresden, Sachsen, Germany',
    'Munich, Bavaria, Germany',
    'Dresden, Saxony, Germany'
];

export function Filter() {
    const dispatch = useAppDispatch()

const activeLocation = useAppSelector(state => state.jobs.filterLocation);
const isRemoteOnly = useAppSelector(state => state.jobs.filterRemote)

    return (
        <aside className="w-full max-w-[260px] flex flex-col gap-8 p-2 bg-white">
            <div>
                <h3 className="text-[17px] font-bold text-gray-900 mb-4">Location</h3>
                <ul className="flex flex-col gap-3">
                    {locations.map((location) => (
                        <li key={location} className="flex items-center">
                            <button 
                                onClick={() => dispatch(setFilterByLocation(location === 'All Locations' ? '' : location))}
                                className="group flex items-center w-full text-left"
                            >
                                <div className={`w-5 h-5 border-2 rounded-full ${
    (location === 'All Locations' && activeLocation === '') || activeLocation === location 
    ? 'border-blue-600' : 'border-gray-300'
}`}>
    {((location === 'All Locations' && activeLocation === '') || activeLocation === location) && (
        <div className="w-2.5 h-2.5 bg-blue-600 rounded-full" />
    )}
</div>
                                <span className={`ml-3 text-[15px] transition-colors ${
                                    (location === 'All Locations' && !activeLocation) || activeLocation === location
                                    ? 'text-gray-900 font-medium' 
                                    : 'text-gray-700 group-hover:text-gray-900'
                                }`}>
                                    {location}
                                </span>
                            </button>
                        </li>
                    ))}
                </ul>
            </div>

            <div>
                <button 
                    className="group flex items-center w-full text-left" 
                    onClick={() => dispatch(setFilterByRemote(!isRemoteOnly))}
                >
                    <div className={`relative flex items-center justify-center w-5 h-5 border-2 rounded-full transition-colors ${
                        isRemoteOnly ? 'border-blue-600' : 'border-gray-300 group-hover:border-blue-600'
                    }`}>
                        {isRemoteOnly && (
                            <div className="w-2.5 h-2.5 bg-blue-600 rounded-full" />
                        )}
                    </div>
                    <span className={`ml-3 text-[15px] font-bold transition-colors ${
                        isRemoteOnly ? 'text-gray-900' : 'text-gray-700 group-hover:text-gray-900'
                    }`}>
                        Remote Only
                    </span>
                </button> 
            </div>
        </aside>
    )
}