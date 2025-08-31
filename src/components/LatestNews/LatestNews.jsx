import React from 'react';
import Marquee from 'react-fast-marquee';
import { Link } from 'react-router-dom';
import './LatestNews.css';

const Latestnews = () => {
    return (
        <div className='flex gap-2 bg-gray-400 px-4 py-3 items-center'>
            <div className='bg-[#D72050] text-base-300 px-3 py-2'>
                <p>Latest</p>
            </div>
            <div>
                <Marquee>
                     <Link to='/news'>
                       Lorem ipsum dolor sit amet, consectetur adipisicing elit. Aperiam laudantium tempore porro iure quos, ipsa eaque dolor non suscipit consequuntur repudiandae maxime maiores fugit exercitationem quia deserunt! Nemo, tempore minus.
                     </Link>
                </Marquee>
            </div>
        </div>
    );
};

export default Latestnews;