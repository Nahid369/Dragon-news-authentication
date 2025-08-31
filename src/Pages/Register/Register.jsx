import React, { useContext } from "react";
import "./Register.css";
import { Link } from "react-router-dom";
import { AuthContext } from "../../Provider/AuthProvider";

const Register = () => {
    const {signInNewUser, setUser} = useContext(AuthContext)

    const handleNewUser = (e) =>{
     e.preventDefault()
     const name= e.target.name.value;
     const email =e.target.email.value;
     const password =e.target.password.value;
    //  console.log(name,email,password)

     signInNewUser(email,password)
     .then((result) => {
        const user =result.user;
        const Final =setUser(user)
        console.log(Final.user)
     })
     .catch((error) =>{
        console.log('Error', error.message)
     })
    }
  return (
    <div className="register min-h-screen flex justify-center items-center">
      <div className="hero bg-base-200 min-h-screen">
        <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
          <div className="card-body">
            <h2 className="text-2xl font-semibold text-center">
              Register Your Account
            </h2>
            <form onSubmit={handleNewUser}>
              <fieldset className="fieldset">
                <label className="label">Your Name</label>
                <input type="name" name='name' className="input" placeholder="Your Name" />
                <label className="label">Email</label>
                <input type="email" name='email' className="input" placeholder="Email" />
                <label className="label">Password</label>
                <input
                  type="password"
                  name='password'
                  className="input"
                  placeholder="Password"
                />
                <div>
                  <a className="link link-hover">Forgot password?</a>
                </div>
                <button className="btn btn-neutral mt-4">Register</button>
              </fieldset>
            </form>
            <p>
              Already have an Account? Please{" "}
              <Link className="text-success" to="/auth/login">
                Login
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
