import React, { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

export const Header = () => {

    const location = useLocation()

    const [show, setShow] = useState(true)
    useEffect(() => {
        if (location.pathname == '/') {
            setShow(false)
        } else {
            setShow(true)
        }
    }, location.pathname)

    return (
        <nav className={show ? 'show-header' : 'hide-header'}>
            <div className="nav">
                <div className="logo">chinhari</div>
                <div className="hamburger">button</div>
            </div>
        </nav>
    )
}
