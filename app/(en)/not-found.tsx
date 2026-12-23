/* Each language needs its own, or an unknown address loses the menu and footer. */
export default function NotFound() {
  return (
    <main className="min-h-[60vh] flex flex-col items-center justify-center gap-3 px-6 pt-20 text-center">
      <h1 className="text-4xl font-bold text-white">404</h1>
      <p className="text-white/70">This page could not be found.</p>
    </main>
  )
}
