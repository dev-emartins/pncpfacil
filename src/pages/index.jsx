import { Outlet } from "react-router-dom"
import { Header, Footer } from "@/components/layout"

function App() {
  return (
    <>
      <Header />
      <main className="flex-1 w-full max-w-7xl px-4 sm:px-6 py-6 md:py-8 flex flex-col items-center gap-6">
        <Outlet />
      </main>
      <Footer />
    </>
  )
}

export default App
