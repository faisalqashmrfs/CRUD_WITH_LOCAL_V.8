import './Navbar.css'
import { Link } from 'react-router-dom'

export default function Navbar() {
  return (
    <nav>
        <ul>
            <Link to={"/"}>Main</Link>
            <Link to={"/Create"}>Create</Link>
        </ul>
    </nav>
  )
}
