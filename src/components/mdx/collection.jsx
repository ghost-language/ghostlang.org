export function Collection({ children }) {
  return (
    <div className="wide not-prose my-6 gap-6 rounded-well bg-card p-5 font-mono text-[13px] sm:columns-2 lg:columns-3 [&_a:hover]:bg-paper [&_a]:block [&_a]:truncate [&_a]:rounded-lg [&_a]:px-2 [&_a]:py-1.5">
      {children}
    </div>
  )
}
