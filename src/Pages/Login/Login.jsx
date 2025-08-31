import React from "react";
import './Login.css';
import { Link } from "react-router-dom";

const Login = () => {
  return (
    <div className="login min-h-screen flex justify-center items-center">
      <div className="hero bg-base-200 min-h-screen">
        <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
          <div className="card-body">
            <h2 className="text-2xl font-semibold text-center">Login Your Account</h2>
            <fieldset className="fieldset">
              <label className="label">Email</label>
              <input type="email" className="input" placeholder="Email" />
              <label className="label">Password</label>
              <input type="password" className="input" placeholder="Password" />
              <div>
                <a className="link link-hover">Forgot password?</a>
              </div>
              <button className="btn btn-neutral mt-4">Login</button>
            </fieldset>
            <p>Dont have an Account? Please <Link className="text-red-600" to='/auth/register'> Register</Link></p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
