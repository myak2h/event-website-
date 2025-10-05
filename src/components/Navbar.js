import React from "react";
import './Navbar.css';

function Navbar() {
    return (
        <div className="navbar">
            
            <ul>
                <li><a href="default.asp">Home</a></li>
                <li><a href="news.asp">Services</a></li>
                <li><a href="contact.asp">Contact</a></li>
                <li><a href="about.asp">About</a></li>
            </ul>
        </div>
    );
}
export default Navbar