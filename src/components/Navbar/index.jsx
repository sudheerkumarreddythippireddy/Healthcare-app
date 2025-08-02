import { Link } from "react-router-dom";
import { FaRegHeart } from "react-icons/fa";

const Navbar = () => {
    return (
        <nav className="sticky-top bg-white shadow-sm px-4 px-md-5 py-3">
            <div className="container-fluid d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center">
                <Link to="/" className="d-flex align-items-center text-decoration-none">
                    <FaRegHeart size={24} color="blue" />
                    <span className="ms-2 fs-5 fs-md-4 fw-semibold text-dark">CareConnect</span>
                </Link>

                
                <div className="d-none d-md-block mt-2 mt-md-0">
                    <Link to="/" className="fs-6 fs-md-5 text-decoration-none text-dark">Home</Link>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
