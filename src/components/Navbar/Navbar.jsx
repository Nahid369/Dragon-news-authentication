import React from 'react';
import './Navbar.css';
import { Link } from 'react-router-dom';
import loginicon from '../../assets/user.png'

const Navbar = () => {
    return (
        <div className='flex justify-between'>
            <div className="div"></div>
            <div className="main_nav space-x-5">
                <Link to='/'>home</Link>
                <Link to='/about'>about</Link>
                <Link to='/carrer'>career</Link>
            </div>
            <div className="logo_section flex gap-2 items-center">
                <img src={loginicon} alt="" />
                <Link to='/auth/login' className='btn btn-neutral rounded-none'>login</Link>
            </div>
        </div>
    );
};

export default Navbar;