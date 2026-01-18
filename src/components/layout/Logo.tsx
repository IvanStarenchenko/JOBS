import { FaSuitcase } from "react-icons/fa";
import Link from "next/link";
export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-x-2">
      <FaSuitcase size={24} />
      <span className="text-md mt-1 font-semibold">JobSearch</span>
    </Link>
  );
}
