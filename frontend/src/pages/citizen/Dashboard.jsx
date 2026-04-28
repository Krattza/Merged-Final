import React from "react";
import CitizenNavbar from "../../components/citizen/CitizenNavbar";
import DashboardSummary from "../../components/citizen/DashboardSummary";
import CitizenSidebar from "../../components/citizen/CitizenSidebar";


const Dashboard = ({ firstName, lastName }) => {
  return (
    <div className="min-h-screen bg-[#0F172A] text-white">
      
      {/* Navbar */}
      <div className="sticky top-0 z-50 backdrop-blur-lg bg-white/5 border-b border-white/10 mb-4">
        <CitizenNavbar firstName={firstName} lastName={lastName} />
      </div>

      {/* Layout */}
      <div className="flex">
        
        {/* Sidebar */}
        <CitizenSidebar />

        {/* Content */}
        {/* <main className="flex-1 p-6 md:p-10"> */}
          {/* <div className="max-w-7xl mx-auto"> */}
           <main className="flex-1 rounded-4xl">
    <div className="w-full max-w-7xl mx-auto">
      <DashboardSummary />
    </div>
  </main>
          {/* </div>
        </main> */}

      </div>
    </div>
  );
};

export default Dashboard;