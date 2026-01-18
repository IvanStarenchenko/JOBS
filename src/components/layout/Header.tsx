import { Logo } from "./Logo"
import { Buttons } from "./Buttons"
export function Header() {
    return <div className="flex items-center justify-between p-4 border-b border-b-zinc-200 dark:border-b-zinc-700">
        <Logo/>
        <Buttons/>
    </div>
}
