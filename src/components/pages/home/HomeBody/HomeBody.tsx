import { Jobs } from "./Components/Jobs/Jobs"
import { Filter } from "./Components/Filter/Filter"
export function HomeBody() {
  
    return <div className="flex items-start justify-between mt-[50px]">
        <Filter />
        <Jobs />
        </div>
}
