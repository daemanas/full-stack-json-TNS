import { Link } from "react-router-dom";
const Navbar = () => {
    return (
        <nav className="navbar bg-body-tertiary">
            <div className="container-fluid">
                <Link className="navbar-brand" to="/form">Navbar</Link>
            </div>
        </nav>
    )
}

export default Navbar