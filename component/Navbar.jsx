import React from "react";
import { FaUserCircle } from "react-icons/fa";

const Navbar = () => {
    return (
        <nav
            className="navbar navbar-expand-lg sticky-top"
            style={{ backgroundColor: "rgba(17, 42, 78, 0.5)" }}
        >
            <div className="container-fluid">
                {/* Brand Title */}
                <a className="navbar-brand fs-1 ps-5 text-light" href="#">
                    MediMitra
                </a>

                {/* Account Icon */}
                <div className="ms-auto pe-4">
                    <FaUserCircle size={35} color="white" style={{ cursor: "pointer" }} />
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
