import React from 'react';
import Sidebar from './Sidebar';

function Dashboard() {
  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <div className="flex-shrink-0">
        <Sidebar />
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col justify-center items-start p-10">
        <h1 className="text-5xl font-bold text-fuchsia-600 mb-4">Chatty</h1>
        <p className="text-lg text-gray-700">
          There is always someone with whom you can talk.
        </p>
      </div>
    </div>
  );
}

export default Dashboard;
