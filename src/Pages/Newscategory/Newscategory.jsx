import React from 'react';
import { useLoaderData } from 'react-router-dom';
import Newsdetails from '../../components/Newsdetails/Newsdetails';


const Newscategory = () => {
   const {data}= useLoaderData()
   console.log(data)
    return (
        <div>
           <p>{data.length}</p>
           {
            data.map(singlenewsdata => <Newsdetails
            key={singlenewsdata._id}
            holenews={singlenewsdata}
            ></Newsdetails> )
           }
        </div>
    );
};

export default Newscategory;