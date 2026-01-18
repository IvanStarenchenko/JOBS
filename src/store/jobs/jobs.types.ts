export interface IJOB {
    slug: string;
    title: string;
    company_name: string;
    description: string;
    url: string;
    remote: boolean;
    tags: string[];
    location: string;
    readonly postedDate: string;
}
export interface JobsResponse {
    data: IJOB[]
    links: {
        next: string | null
        prev: string | null
    }
    meta: {
        current_page: number
        last_page: number
    }
}