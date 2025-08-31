import React from 'react';
import './Sociallogin.css'
import { FaGoogle } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

const Sociallogin = () => {
    return (
        <div className='flex flex-col'>
            <p className='font-semibold mb-2'>Login with</p>
            <button className=' btn flex items-center gap-4 mb-3'>
            <FaGoogle /> login with google
            </button>
            <button className=' btn flex items-center gap-4'>
            <FaXTwitter /> login with X
            </button>
        </div>
    );
};

export default Sociallogin;