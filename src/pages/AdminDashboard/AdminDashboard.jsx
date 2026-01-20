import React from "react";

const AdminDashboard = () => {
  return (
    <div className="pt-[120px] min-h-screen bg-gray-50 py-12 px-6 lg:px-20">
      <div className="container max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">
          Admin Dashboard
        </h1>
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <p className="text-gray-600">
            Welcome to the admin dashboard. This is a secure area for managing the application.
          </p>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
