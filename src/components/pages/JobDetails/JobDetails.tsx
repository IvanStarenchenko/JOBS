'use client'
import { usePathname } from "next/navigation"
import { useAppSelector } from "@/store/hooks/hooks";
import { useMemo } from "react";

export function JobDetails() {
    const jobs = useAppSelector(state => state.jobs.jobs)
    const pathname = usePathname();
    
    const foundJob = useMemo(() => {
        const slug = pathname.split('/')[1];
        return jobs.find((job) => job.slug === slug);
    }, [pathname, jobs]);

    if (!foundJob) return null;

    return (
        <div className="max-w-4xl mx-auto p-8 bg-white text-[#374151] font-sans">
            <div className="mb-6">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">
                    {foundJob.title}
                </h1>
                
                <div className="flex items-center gap-4 text-gray-600 mb-4">
                    <div className="flex items-center gap-1.5">
                        <span className="text-lg">TechCorp</span> 
                    </div>
                    <span>•</span>
                    <div className="flex items-center gap-1.5">
                        <span>{foundJob.location}</span>
                    </div>
                </div>

                <div className="text-xl font-bold text-gray-900 mb-6">
                    $140k - $180k
                </div>

                <div className="flex flex-wrap gap-2 mb-8">
                    {foundJob.tags.map((tag) => (
                        <span 
                            key={tag} 
                            className="px-3 py-1 bg-gray-100 text-gray-600 rounded-md text-sm font-medium"
                        >
                            {tag}
                        </span>
                    ))}
                </div>
            </div>

            <hr className="border-gray-200 mb-8" />

            <div className="mb-10">
                <div 
                    className="prose prose-slate max-w-none 
                        prose-headings:text-gray-900 prose-headings:font-semibold
                        prose-p:text-gray-700 prose-p:leading-relaxed
                        prose-li:text-gray-700
                        prose-strong:text-gray-900
                        prose-a:text-blue-600 hover:prose-a:underline"
                    dangerouslySetInnerHTML={{ __html: foundJob.description }} 
                />
            </div>

            <div className="mt-10 pt-8 border-t border-gray-100">
                <a 
                    href={foundJob.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center px-6 py-3 bg-[#111827] text-white font-medium rounded-lg hover:bg-black transition-all"
                >
                    Apply Now
                    <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                </a>
            </div>
        </div>
    );
}