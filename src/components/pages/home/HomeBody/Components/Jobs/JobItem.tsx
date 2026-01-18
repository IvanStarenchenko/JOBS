import { IJOB } from "@/store/jobs/jobs.types";
import { Tag } from "./Tags";
import { FaBuildingColumns } from "react-icons/fa6";
import { ImLocation } from "react-icons/im";
import { useRouter } from "next/navigation";
interface IProps {
  job: IJOB;
}
export function JobItem({ job }: IProps) {
  const router = useRouter();
  return (
    <div
      key={job.slug}
      className="
      flex
    h-full
flex-col
w-full
max-w-md
rounded-2xl
border
min-h-[250px]
border-gray-200
bg-white
p-6
shadow-sm
					"
    >
      <h3 className="text-lg font-semibold text-gray-900">{job.title}</h3>

      <div className="mt-2 flex flex-wrap items-center gap-2 text-sm text-gray-500">
        <span className="font-medium text-gray-700">
          <FaBuildingColumns className="inline mr-1" />
          {job.company_name}
        </span>
        <span>•</span>
        <span>
          <ImLocation className="inline mr-1" />
          {job.location}
        </span>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {job.remote && <Tag label="Remote" />}

        {job.tags.map((tag) => (
          <Tag key={tag} label={tag} />
        ))}
      </div>

      <button
      onClick={() => router.push(`/${job.slug}`)}
        className="
							mt-auto
                            
							w-fit
							rounded-lg
							border
							border-gray-300
							px-4
							py-2
							text-sm
							font-medium
							text-gray-900
							transition
							hover:bg-gray-50
						"
      >
        View details
      </button>
    </div>
  );
}
