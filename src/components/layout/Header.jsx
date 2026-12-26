import { NavBar } from "@/components/layout"

function Header() {
  return (
    <header className="w-full sticky top-0 z-40 flex justify-center bg-card/90 backdrop-blur-md border-b border-line/80">
      <section className="max-w-7xl w-full flex justify-between items-center px-4 sm:px-6 py-3.5">
        <NavBar />
      </section>
    </header>
  )
}

export default Header
