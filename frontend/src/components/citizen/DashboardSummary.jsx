import React from "react";
import ApplicationStatus from "./ApplicationStatus";
import ProgressTracker from "./ProgressTracker";

import AmendmentStatus from "./amendment/AmendmentStatus";
import RenewalStatus from "./renewals/RenewalStatus";
import AmendmentProgress from "./amendment/AmendmentProgress";
import RenewalProgress from "./renewals/RenewalProgress";



const DashboardSummary = () => {
  return (
    <div className="flex flex-col gap-16 p-8 bg-gray-700 min-h-screen border-0 rounded-4xl ">

      {/* Application Status */}
      <div className="bg-gray-800/80 h-[250px] backdrop-blur-md border border-gray-600 shadow-lg rounded-3xl p-6 transition-all duration-300 hover:shadow-xl">

        <h2 className="text-2xl font-semibold text-center text-white mb-6 tracking-wide">
          Application Status
        </h2>

        <ApplicationStatus />
      </div>

      {/* Progress Tracker */}
      <div className="bg-gray-800/80 h-[350px] backdrop-blur-md border border-gray-600 shadow-lg rounded-3xl p-6 transition-all duration-300 hover:shadow-xl">

        <h2 className="text-2xl text-center font-semibold text-white mb-6 tracking-wide">
          Application Progress
        </h2>

        <ProgressTracker />
      </div>

      <div className="bg-gray-800/80 h-[350px] backdrop-blur-md border border-gray-600 shadow-lg rounded-3xl p-6 transition-all duration-300 hover:shadow-xl">
        <h1 className="text-2xl text-center font-semibold text-white mb-6 tracking-wide">Amendment Status</h1>
        <AmendmentStatus />
      </div>

      <div className="bg-gray-800/80 h-[350px] backdrop-blur-md border border-gray-600 shadow-lg rounded-3xl p-6 transition-all duration-300 hover:shadow-xl">
        <h1 className="text-2xl text-center font-semibold text-white mb-6 tracking-wide">Amendment Progress</h1>
        <AmendmentProgress />
      </div>

       
      
      <div className="bg-gray-800/80 h-[350px] backdrop-blur-md border border-gray-600 shadow-lg rounded-3xl p-6 transition-all duration-300 hover:shadow-xl">
        <h1 className="text-2xl text-center font-semibold text-white mb-6 tracking-wide">Renewal Status</h1>
        <RenewalStatus />
      </div>

      <div className="bg-gray-800/80 h-[350px] backdrop-blur-md border border-gray-600 shadow-lg rounded-3xl p-6 transition-all duration-300 hover:shadow-xl">
        <h1 className="text-2xl text-center font-semibold text-white mb-6 tracking-wide">Renewal Progress</h1>
        <RenewalProgress />
      </div>

    </div>

  );
};

export default DashboardSummary;