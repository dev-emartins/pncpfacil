import { Link } from "react-router-dom"
import l from "@/assets/logo.png"

function Logo({ logo = l, size = "w-28 md:w-40" }){
    return (
        <Link to="/">
            <img className={ size } src={ logo } alt="Logo" />
        </Link>
    )
}

export default Logo