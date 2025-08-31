import React from "react";

const Newsdetails = ({ holenews }) => {
  const {title, author, details, image_url}=holenews;
    
  return (
    <div>
      <p>{title}</p>
      <p>author:{author.name}</p>
      <p>{details}</p>
      
      <img src={image_url} alt="" />
    </div>
  );
};

export default Newsdetails;
