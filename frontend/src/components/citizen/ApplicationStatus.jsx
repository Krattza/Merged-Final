import React, { useEffect, useState } from "react";
import { useNavigate  } from "react-router-dom";

const ApplicationStatus = () => {
  const [dashboardData, setDashboardData] = useState({});
  const [action, setAction] = useState('')
  const navigate = useNavigate()

  async function handleAction() {
    navigate('/registration')
  }
  useEffect(() => {
    async function getApplicationSummary() {
      try {
        let response = await fetch(
          "http://localhost:8500/api/applications/summary",
          {
            credentials: "include",
          },
        );

        if (response.status === 401) {
          const refreshResponse = await fetch(
            "http://localhost:8500/api/users/refresh",
            {
              method: "POST", 
              credentials: "include",
            },
          );

          if (!refreshResponse.ok) {
            alert("Refresh Token Failed!");
            return;
          }

          response = await fetch(
            "http://localhost:8500/api/applications/summary",
            {
              credentials: "include",
            },
          );
        }

        const data = await response.json();
        setDashboardData(data);
        setAction(data.action)
        console.log(data);
      } catch (e) {
        console.log(e);
      }
    }

    getApplicationSummary();
  }, []);

  return (
    <div>
     
        {action === 'register' && <h1 className="text-xl text-black">No data to show.</h1>}
        
        {action !== 'register' &&  <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="bg-black  p-4 rounded-xl hover:opacity-85">
            <h2 className="text-white text-xl">
          Application ID: 
            </h2>
            <p className="text-white text-xl">{dashboardData.application_id}</p>
          </div>
          <div className="bg-black  p-4 rounded-xl hover:opacity-85">
            <h2 className="text-white text-xl">User ID</h2>
            <p className="text-white text-xl">{dashboardData.user}</p>
          </div>
          <div className="bg-black p-4 rounded-xl hover:opacity-85">
             <h2  className="text-white text-xl">Action</h2>
            <button className="text-white text-xl" onClick={handleAction}>{dashboardData.action}</button>
          </div>
          <div className="bg-black p-4 rounded-xl hover:opacity-85">
            <h2 className="text-white text-xl">Status</h2>
            {dashboardData.action === 'Submitted' && <p className="text-white text-xl">{dashboardData.status}</p>}
            {dashboardData.action !== 'Submitted' && <p className="text-white text-xl">{dashboardData.status} at {dashboardData.action}</p>}
            </div>
       </div>}
      
    </div>
  );
};

export default ApplicationStatus;
