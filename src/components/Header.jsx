import { useLocation, Link, NavLink } from 'react-router-dom'
import logo from '../assets/images/logo.png'
import { RxHamburgerMenu } from "react-icons/rx";
import { useState } from 'react';

export const Header = () => {
    const location = useLocation()
    const show = location.pathname !== '/'
    console.log(show)

    const [toggle, setToggle] = useState(false);

    return (
        <nav className={show ? 'show-header' : 'hide-header'}>
            <div className="nav">
                <Link to="/">
                    <div className="logo">
                        <img src={logo} alt="Logo" />
                    </div>
                </Link>
                <div className="menu">
                    <div className="menu-list SMN_effect-31">
                        <NavLink to="/" data-hover="Home"><span>Home</span></NavLink>
                        <Link to="#" data-hover="View Articles"><span>View Articles</span></Link>
                        <Link to="#" data-hover="Check Gallery"><span>Check Gallery</span></Link>
                        <Link to="#" data-hover="About Us"><span>About Us</span></Link>
                    </div>
                </div>
                <div className="hamburger-menu">
                    <div className={`hamburger ${toggle ? 'toggle' : ''}`} onClick={() => setToggle(!toggle)}>
                        <span></span>
                    </div>

                    <div className={`hamburger-menu-slide ${toggle ? 'toggle' : ''}`}>
                        <div className="menu-list">
                            <NavLink to="/" data-hover="Home"><span>Home</span></NavLink>
                            <Link to="#" data-hover="View Articles"><span>View Articles</span></Link>
                            <Link to="#" data-hover="Check Gallery"><span>Check Gallery</span></Link>
                            <Link to="#" data-hover="About Us"><span>About Us</span></Link>
                        </div>
                    </div>
                </div>
            </div>
        </nav>
    )
}