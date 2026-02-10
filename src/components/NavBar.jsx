import React from "react";
import Logo from "../assets/images/logo.svg";
import { RxCaretDown } from "react-icons/rx";
import { RxCaretUp } from "react-icons/rx";
import Features from "./Features";
import Company from "./Company";
import { IoMenu } from "react-icons/io5";
import { IoClose } from "react-icons/io5";
import { useState } from "react";

function NavBar() {
  const [features, setFeatures] = useState(false);
  const [company, setCompany] = useState(false);
  const [show, setShow] = useState(false);

  function handleFeatures() {
    setFeatures((prev) => !prev);
  }

  function handleCompany() {
    setCompany((prev) => !prev);
  }

  function openSideBar() {
    setShow(true);
  }

  function closeSideBar() {
    setShow(false);
  }

  return (
    <div className="navbar">
      <div className="logoSide">
        <img src={Logo} alt="logo" />
      </div>
      <div className={`side ${show === true ? "active" : ""}`}>
        <div className="left">
          <div className="logo">
            <img src={Logo} alt="logo" />
          </div>

          <IoClose className="close" onClick={closeSideBar} />
          <ul className="navList">
            <li onClick={handleFeatures} className="feature">
              <div className="holder">
                Features
                {features === true ? (
                  <RxCaretUp className="dropIcon" />
                ) : (
                  <RxCaretDown className="dropIcon" />
                )}
              </div>
              {features === true && <Features />}
            </li>
            <li onClick={handleCompany} className="comp">
              <div className="holder">
                Company
                {company === true ? (
                  <RxCaretUp className="dropIcon" />
                ) : (
                  <RxCaretDown className="dropIcon" />
                )}
                {company === true && <Company />}
              </div>
            </li>
            <li>Careers</li>
            <li>About</li>
          </ul>
        </div>
        <div className="right">
          <button className="login">Login</button>
          <button className="register">Register</button>
        </div>
      </div>
      <IoMenu className="menu" onClick={openSideBar} />
    </div>
  );
}

export default NavBar;
