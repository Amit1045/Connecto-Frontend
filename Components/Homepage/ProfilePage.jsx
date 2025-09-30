import React from "react";
import CameraAltIcon from "@mui/icons-material/CameraAlt";

function ProfilePage() {
  return (
    <div className="min-h-screen bg-gray-900 text-gray-200 flex flex-col items-center py-10">
      {/* Profile Header */}
      <div className="text-center mb-8">
        <h1 className="text-2xl font-semibold text-yellow-400 mb-2">Profile</h1>
        <p className="text-gray-400">Your profile information</p>
      </div>

      {/* Profile Picture */}
      <div className="relative mb-6">
        <div className="w-32 h-32 rounded-full bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-500 flex items-center justify-center text-4xl font-bold text-white">
          A
        </div>
        <button className="absolute bottom-0 right-0 bg-yellow-400 text-gray-900 p-2 rounded-full shadow-md hover:bg-yellow-500 transition">
          <CameraAltIcon className="w-5 h-5" />
        </button>
      </div>
      <p className="text-gray-400 mb-8 text-sm">
        Click the camera icon to update your photo
      </p>

      {/* Form */}
      <div className="w-full max-w-md space-y-6">
        <div className="flex flex-col">
          <label className="text-gray-400 text-sm mb-1">Full Name</label>
          <input
            type="text"
            defaultValue="Jason Doe"
            className="w-full px-4 py-2 rounded-lg bg-gray-800 border border-gray-700 focus:border-yellow-400 focus:outline-none text-gray-200"
          />
        </div>

        <div className="flex flex-col">
          <label className="text-gray-400 text-sm mb-1">Email Address</label>
          <input
            type="email"
            defaultValue="jason@gmail.com"
            className="w-full px-4 py-2 rounded-lg bg-gray-800 border border-gray-700 focus:border-yellow-400 focus:outline-none text-gray-200"
          />
        </div>
      </div>

      {/* Account Information */}
      <div className="w-full max-w-md mt-10 bg-gray-800 p-6 rounded-xl shadow-md space-y-4">
        <h2 className="text-yellow-400 font-semibold text-lg">Account Information</h2>
        <div className="flex justify-between text-gray-300">
          <span>Member Since</span>
          <span>January 2023</span>
        </div>
        <div className="flex justify-between text-gray-300">
          <span>Account Status</span>
          <span className="text-green-500 font-medium">Active</span>
        </div>
      </div>
    </div>
  );
}

export default ProfilePage;
