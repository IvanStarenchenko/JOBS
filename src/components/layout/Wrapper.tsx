import type { ReactNode } from 'react'

interface WrapperProps {
	children: ReactNode
}

export function Wrapper({ children }: WrapperProps) {
	return (
		<div className="mx-auto w-full max-w-[1660px] px-4 sm:px-6 lg:px-8">
			{children}
		</div>
	)
}
