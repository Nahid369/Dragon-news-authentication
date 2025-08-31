import React from "react";
import "./Multiplelogin.css";
import { FaFacebook } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { FaLinkedin } from "react-icons/fa6";

const Multiplelogin = () => {
  return (
    <div>
      <h1 className="font-semibold py-5">Find Us On</h1>
      <div>
        <div className="join flex join-vertical *:bg-base-100">
          <button className="btn flex  join-item justify-start">
          <FaFacebook />
          <p>Facebook</p>
          </button>
          <button className="btn join-item justify-start">
          <FaXTwitter />
          <p>X(Twitter)</p>
          </button>
          <button className="btn join-item justify-start">
          <FaLinkedin />
          <p>Linkedin</p>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Multiplelogin;
