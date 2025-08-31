import React from "react";
import Header from "../../components/Header/header";
import Latestnews from "../../components/Latestnews/Latestnews";
import "./Homelayout.css";
import Navbar from "../../components/Navbar/Navbar";
import Leftnavbar from "../../components/Leftnavbar/Leftnavbar";
import Rightnav from "../../components/Rightnav/Rightnav";
import { Outlet } from "react-router-dom";






const Homelayout = () => {
  return (
    <div className="hello">
      <Header>
        <Header></Header>
      </Header>
      <section className="w-11/12 mx-auto">
        <Latestnews></Latestnews>
      </section>
      <nav className="w-11/12 mx-auto py-2">
        <Navbar></Navbar>
      </nav>
      <main className="w-11/12 mx-auto mt-5 grid md:grid-cols-12 gap-3">
        <aside className="col-span-3">
           <Leftnavbar></Leftnavbar>
        </aside>
        <div className="content_area col-span-6">
          <Outlet></Outlet>
        </div>
        <aside className="col-span-3">
           <Rightnav></Rightnav>
        </aside>
      </main>
    </div>
  );
};

export default Homelayout;
