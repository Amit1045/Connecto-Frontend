import React from "react";
import SettingsIcon from "@mui/icons-material/Settings";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import LogoutIcon from "@mui/icons-material/Logout";
import { Link } from "react-router-dom";


function Navbar() {
    function handleclickLogout(){
        alert("Logout Successfully !! ")
    }
  return (
    <nav className="w-full bg-white shadow-md px-6 py-3 flex items-center justify-between">
      {/* Left Side: Logo */}
      <Link to={'/'}>
      <div className="flex items-center space-x-2">
        <img
          src="https://img.icons8.com/ios-filled/50/000000/network.png"
          alt="Connecto Logo"
          className="w-6 h-6"
        />
        <span className="text-xl font-bold text-blue-600">Connecto</span>
      </div>
      </Link>

      {/* Right Side: Icons */}
      <div className="flex items-center space-x-6">
        {/* Settings */}
        <button className="flex items-center space-x-1 text-gray-700 hover:text-blue-600 transition">
          <SettingsIcon className="w-5 h-5" />
          <span className="hidden sm:inline text-sm">Settings</span>
        </button>

        {/* Profile */}
        <Link to={'/profile'}>
        <button className="flex items-center space-x-1 text-gray-700 hover:text-blue-600 transition">
          <AccountCircleIcon className="w-5 h-5" />
          <span className="hidden sm:inline text-sm">Profile</span>
        </button>
        </Link>
        {/* Logout */}
        <Link to={'/login'}>
        <button onClick={handleclickLogout}
        className="flex items-center space-x-1 text-red-600 hover:text-red-700 transition">
          <LogoutIcon className="w-5 h-5" />
          <span className="hidden sm:inline text-sm">Logout</span>
        </button>
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
