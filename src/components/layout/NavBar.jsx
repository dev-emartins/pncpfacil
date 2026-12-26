import { useState, useEffect } from "react"
import { NavLink, useLocation } from "react-router-dom"
import { X, Menu } from "lucide-react"
import { Social, IconButton } from "@/components/ui"
import { Logo } from "@/components/layout"

function NavBar() {
  const [isOpen, setIsOpen] = useState(false)

  const { pathname } = useLocation()
  // Editais, atas, contratos e detalhes fazem parte do Início
  const inHome = pathname === "/" || /^\/(editais|atas|contratos|detalhes)(\/|$)/.test(pathname)

  const nav = [
    ["Início", "/"], ["Sobre", "/sobre"], ["Contato", "/contato"],
  ]

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setIsOpen(false)
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [])

  const links = nav.map(([title, url]) => (
    <li key={url}>
      <NavLink
        to={url}
        end={url === "/"}
        onClick={() => setIsOpen(false)}
        aria-current={url === "/" && inHome ? "page" : undefined}
        className={({ isActive }) =>
          `block px-3 py-2 text-sm font-semibold border-b-3 transition-colors ${
            isActive || (url === "/" && inHome) ? "border-signal text-ink" : "border-transparent text-ink-soft hover:text-primary"
          }`
        }
      >
        {title}
      </NavLink>
    </li>
  ))

  return (
    <nav aria-label="Principal" className="w-full flex flex-wrap items-center justify-between gap-4">
      <Logo />
      <ul className="hidden lg:flex items-center gap-1">{links}</ul>
      <div className="hidden lg:flex"><Social /></div>
      <IconButton
        className="lg:hidden bg-primary-100 text-ink"
        icon={isOpen ? X : Menu}
        label={isOpen ? "Fechar menu" : "Abrir menu"}
        aria-expanded={isOpen}
        onClick={() => setIsOpen(!isOpen)}
        size="icon-xl"
        variant="soft"
      />
      {isOpen && <ul className="lg:hidden w-full pt-3 flex flex-col gap-2 divide-y divide-primary-100">{links}</ul>}
    </nav>
  )
}

export default NavBar
