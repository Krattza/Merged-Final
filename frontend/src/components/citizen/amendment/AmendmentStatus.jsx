import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const AmendmentStatus = () => {
  const [progressData, setProgressData] = useState({});
  const [action, setAction] = useState("");
  const navigate = useNavigate()


  const handleSubmit = ()=> {
    navigate('/amendments')
  }

  // Fetching progress table form ammendements
  useEffect(() => {
    async function fetchProgress() {
      try {
        let res = await fetch("http://localhost:8500/api/ammends/progress", {
          credentials: "include",
        });

        if (res.status === 401) {
          const refreshRes = await fetch(
            "http://localhost:8500/api/users/refresh",
            {
              method: "POST",
              credentials: "include",
            },
          );

          if (!refreshRes.ok) {
            alert("Session expired");
            return;
          }

          res = await fetch("http://localhost:8500/api/ammends/progress", {
            credentials: "include",
          });
        }

        const data = await res.json();

        console.log(data);
        setProgressData(data);
        setAction(data.action);
      } catch (e) {
        console.log(e);
      }
    }

    fetchProgress();
  }, []);

  //   useEffect(()=> {
  //     console.log('Progress DAta: ', progressData)
  //   }, [progressData])

  return (
    <div>
      {action === "register" && (
        <h1 className="text-xl text-black">No data to show.</h1>
      )}

      {action !== "register" && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="bg-black  p-4 rounded-xl hover:opacity-85">
            <h2 className="text-white text-xl">Application ID:</h2>
            <p className="text-white text-xl">{progressData.application_id}</p>
          </div>
          <div className="bg-black  p-4 rounded-xl hover:opacity-85">
            <h2 className="text-white text-xl">User ID</h2>
            <p className="text-white text-xl">{progressData.user}</p>
          </div>
          <div className="bg-black p-4 rounded-xl hover:opacity-85" onClick={handleSubmit}>
            <h2 className="text-white text-xl">Action</h2>
            <button className="text-white text-xl">
              {progressData.action}
            </button>
          </div>
          <div className="bg-black p-4 rounded-xl hover:opacity-85">
            <h2 className="text-white text-xl">Status</h2>
            {progressData.action === "Submitted" && (
              <p className="text-white text-xl">{progressData.status}</p>
            )}
            {progressData.action !== "Submitted" && (
              <p className="text-white text-xl">
                {progressData.status} at {progressData.action}
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default AmendmentStatus;

//  const [dashboardData, setDashboardData] = useState({});
//   const [action, setAction] = useState('')
//   const navigate = useNavigate()

//   async function handleAction() {
//     navigate('/registration')
//   }
//   useEffect(() => {
//     async function getApplicationSummary() {
//       try {
//         let response = await fetch(
//           "http://localhost:8500/api/applications/summary",
//           {
//             credentials: "include",
//           },
//         );

//         if (response.status === 401) {
//           const refreshResponse = await fetch(
//             "http://localhost:8500/api/users/refresh",
//             {
//               method: "POST",
//               credentials: "include",
//             },
//           );

//           if (!refreshResponse.ok) {
//             alert("Refresh Token Failed!");
//             return;
//           }

//           response = await fetch(
//             "http://localhost:8500/api/applications/summary",
//             {
//               credentials: "include",
//             },
//           );
//         }

//         const data = await response.json();
//         setDashboardData(data);
//         setAction(data.action)
//         console.log(data);
//       } catch (e) {
//         console.log(e);
//       }
//     }

//     getApplicationSummary();
//   }, []);
