import React, { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { Link, NavLink } from 'react-router-dom';
import logo from '../assets/images/logo.png';

export const Header = () => {

    const location = useLocation()
    const [show, setShow] = useState(true)

    useEffect(() => {
        setShow(location.pathname !== '/')
    }, [location.pathname])

    return (
        <nav className={show ? 'show-header' : 'hide-header'}>
            <div className="nav">
                <Link to="/">
                    <div className="logo">
                        <img src={logo} alt="" />
                    </div>
                </Link>
                <div className="menu">
                    <div className="menu-list">
                        <NavLink to={'/'}>Home</NavLink>
                        <NavLink to={'/'}>View Articles</NavLink>
                        <NavLink to={'/'}>check gallery</NavLink>
                        <NavLink to={'/'}>about us</NavLink>
                    </div>
                </div>
                {/* <div className="hamburger">button</div> */}
            </div>
        </nav>
    )
}
