import React, { useEffect, useState } from "react";

const AmendmentProgress = () => {

    const [progress, setProgress] = useState(0);
  const [action, setAction] = useState("");

  const steps = [
  "edit",
  "preview",
  "payment",
  "esign",
  "download_application",
  "completed",
];
const currentIndex = steps.indexOf(action);
const progressPercent = (currentIndex / (steps.length - 1)) * 100;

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
          const normalizeAction = (action) => {
          return action.toLowerCase().replace(/\s+/g, "_");
        };

        const normalized = normalizeAction(data.action);

        if (normalized === "submitted") {
  setAction("completed");
  setProgress(100);
} else {
  setAction(normalized);
  setProgress(actionToPercent[normalized] || 0);
}
        } catch (e) {
          console.log(e);
        }
      }
  
      fetchProgress();
    }, []);


  return (

  <div className="w-full bg-black p-6 rounded-xl border border-[#E8E5E0]">
      {/* Title */}
      <h2 className="text-lg text-center text-white font-semibold mb-4 tracking-tight">Ammendment Progress</h2>

      {/* Progress Bar */}
      {/* <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
        <div
          className="h-full bg-black transition-all duration-500"
          style={{ width: `${progress}%` }}
        />
      </div> */}
      <div className="w-full bg-[#ECE9E4] rounded-full h-3 overflow-hidden">
  {/*  backgr */}

  <div
    className="h-3 rounded-full bg-gradient-to-r from-[#6F4E37] via-[#8B5E3C] to-[#A67B5B] transition-all duration-700 relative"
    style={{ width: `${progressPercent}%` }}
  >
    {/*gradient + smooth animation */}

    <div className="absolute inset-0 bg-white/20 rounded-full animate-pulse"></div>
    {/* frsine effect */}
  </div>
</div>

      {/* Labels */}
      {/* <div className="flex justify-between mt-2 text-lg font-semibold text-gray-600"> */}
        <div className="flex justify-between mt-3 text-xs text-gray-500">
        
        <span className="text-lg text-white font-semibold">Edit</span>
        <span className="text-lg text-white font-semibold">Preview</span>
        <span className="text-lg text-white font-semibold">Payment</span>
        <span className="text-lg text-white font-semibold">E-Sign</span>
        <span className="text-lg text-white font-semibold">Download</span>
        <span className="text-lg text-white font-semibold">Done</span>
      </div>

      {/* Current Status */}
<div className="mt-4 text-white text-sm">
        Current Step: <span className="font-semibold  capitalize">{action}</span>{" "}
        ({progress}%)
      </div>
    </div>
  );
};

export default AmendmentProgress;

// import React, { useEffect, useState } from "react";

// const AmendmentProgress = () => {

//     const [progress, setProgress] = useState(0);
//   const [action, setAction] = useState("");

//   const actionToPercent = {
//     edit: 15,
//     preview: 30,
//     payment: 50,
//     esign: 70,
//     download_application: 85,
//     completed: 100,
//   };

//     useEffect(() => {
//       async function fetchProgress() {
//         try {
//           let res = await fetch("http://localhost:8500/api/ammends/progress", {
//             credentials: "include",
//           });
  
//           if (res.status === 401) {
//             const refreshRes = await fetch(
//               "http://localhost:8500/api/users/refresh",
//               {
//                 method: "POST",
//                 credentials: "include",
//               },
//             );
  
//             if (!refreshRes.ok) {
//               alert("Session expired");
//               return;
//             }
  
//             res = await fetch("http://localhost:8500/api/ammends/progress", {
//               credentials: "include",
//             });
//           }
  
//           const data = await res.json();
  
//           console.log(data);
//           const normalizeAction = (action) => {
//           return action.toLowerCase().replace(/\s+/g, "_");
//         };

//         const normalized = normalizeAction(data.action);

//         if (normalized === "submitted") {
//   setAction("completed");
//   setProgress(100);
// } else {
//   setAction(normalized);
//   setProgress(actionToPercent[normalized] || 0);
// }
//         } catch (e) {
//           console.log(e);
//         }
//       }
  
//       fetchProgress();
//     }, []);


//   return (

//   <div className="w-full bg-black p-6 rounded-xl border border-[#E8E5E0]">
//       {/* Title */}
//       <h2 className="text-lg text-center text-white font-semibold mb-4 tracking-tight">Application Progress</h2>

//       {/* Progress Bar */}
//       {/* <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
//         <div
//           className="h-full bg-black transition-all duration-500"
//           style={{ width: `${progress}%` }}
//         />
//       </div> */}
//       <div className="w-full bg-[#ECE9E4] rounded-full h-3 overflow-hidden">
//   {/*  backgr */}

//   <div
//     className="h-3 rounded-full bg-gradient-to-r from-[#6F4E37] via-[#8B5E3C] to-[#A67B5B] transition-all duration-700 relative"
//     style={{ width: `${progress}%` }}
//   >
//     {/*gradient + smooth animation */}

//     <div className="absolute inset-0 bg-white/20 rounded-full animate-pulse"></div>
//     {/* frsine effect */}
//   </div>
// </div>

//       {/* Labels */}
//       {/* <div className="flex justify-between mt-2 text-lg font-semibold text-gray-600"> */}
//         <div className="flex justify-between mt-3 text-xs text-gray-500">
        
//         <span className="text-lg text-white font-semibold">Edit</span>
//         <span className="text-lg text-white font-semibold">Preview</span>
//         <span className="text-lg text-white font-semibold">Payment</span>
//         <span className="text-lg text-white font-semibold">E-Sign</span>
//         <span className="text-lg text-white font-semibold">Download</span>
//         <span className="text-lg text-white font-semibold">Done</span>
//       </div>

//       {/* Current Status */}
// <div className="mt-4 text-white text-sm">
//         Current Step: <span className="font-semibold  capitalize">{action}</span>{" "}
//         ({progress}%)
//       </div>
//     </div>
//   );
// };

// export default AmendmentProgress;