export function Buttons() {
  return (
    <div className="flex items-center gap-x-6">
      <span>Jobs</span>
      <button className="bg-foreground text-white p-3 rounded-xl transition-all duration-300 text-sm hover:bg-foreground/80"> Post a Job</button>
    </div>
  );
}
