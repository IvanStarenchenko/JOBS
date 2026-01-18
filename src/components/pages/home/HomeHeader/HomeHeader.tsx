'use client';
import { Search } from "./Search";

export function HomeTop() {
     
  return (
    <>
      <div className="flex flex-col gap-y-2">
        <h1>Find Your Next Role</h1>
        <p>Discover opportunities from companies around the world</p>
      </div>
      <Search />
    </>
  );
}
