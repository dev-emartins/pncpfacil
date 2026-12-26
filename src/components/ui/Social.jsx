import { Link } from "react-router-dom"
import { Github, Instagram, Linkedin, Envelop } from "./Icons"
import IconButton from "./IconButton"

const SOCIAL = [
  { name: "Email", icon: Envelop, link: "mailto:everaldoinfortecnico@gmail.com" },
  { name: "Instagram", icon: Instagram, link: "https://www.instagram.com/dev_emartins" },
  { name: "Linkedin", icon: Linkedin, link: "https://www.linkedin.com/in/everaldomartins" },
  { name: "GitHub", icon: Github, link: "https://github.com/dev-emartins" },
]

function Social({ className = "", colorClass = "text-ink-faint hover:text-ink" }) {
  return (
    <div className={`flex items-center gap-0.5 ${className}`}>
      {SOCIAL.map((item) => (
        <IconButton
          key={item.name}
          as={Link}
          to={item.link}
          target="_blank"
          rel="noopener noreferrer"
          icon={item.icon}
          label={item.name}
          variant="ghost"
          size="icon"
          className={colorClass}
        />
      ))}
    </div>
  )
}

export default Social
