import React from "react";
import { navItems } from "../constants";
import logo from "../assets/pictures/logo.jpeg";
import { Link } from "react-router-dom";
import { AiOutlineClose, AiOutlineAlignLeft } from "react-icons/ai";
import { useState } from "react";
import { Dropdown } from "flowbite-react";

const Navbar = () => {
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

  const toggleNavbar = () => {
    setMobileDrawerOpen(!mobileDrawerOpen);
  };

  return (
    <nav className="sticky top-0 z-999 py-3 backdrop:blur-lg  border-blue-600/50">
      <div className="container px-4 mx-auto relative text-sm">
        <div className="flex justify-between items-center">
          <div className="flex items-center flex-shrink-0">
            <img src={logo} alt="logo" className="h-10 w-10 mr-2" />
            <span className="text-xl tracking-tight text-blue-600/100 font-medium">
              Dunamis Revival Centre
            </span>
          </div>
          <ul className="hidden lg:flex ml-14 space-x-12">
            {navItems.map((item, index) => (
              <li key={index} className="pt-2">
                <Link to={item.to}>{item.text}</Link>
              </li>
            ))}
            <li>
              <Dropdown label="Announcements">
                <Dropdown.Item>
                    <Link to={"/events"}>Events</Link>
                </Dropdown.Item>
                <Dropdown.Item>
                    <Link to={"/cellgroups"}>Cell Groups</Link>
                </Dropdown.Item>
                <Dropdown.Divider />
                <Dropdown.Item>
                    <Link to={"/calendar"}>Calendar</Link>    
                </Dropdown.Item>
              </Dropdown>
            </li>
          </ul>

          <div className="lg:hidden md:flex flex-col justify-end">
            <button onClick={toggleNavbar}>
              {mobileDrawerOpen ? <AiOutlineClose /> : <AiOutlineAlignLeft />}
            </button>
          </div>
        </div>
        {mobileDrawerOpen && (
          <div className="fixed right-0 z-20  w-full p-12 flex  bg-blue-400 flex-col justify-center items-center lg:hidden">
            <ul>
              {navItems.map((item, index) => (
                <li key={index} className="py-4">
                  <Link to={item.to}>{item.text}</Link>
                </li>
              ))}
            </ul>
            <div className="flex space-x-6">
              <Link
                to="/contact"
                className="bg-gradient-to-r from-blue-600/100 to-blue-600/50 text-white py-2 px-3 rounded-md"
              >
                Contact
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
