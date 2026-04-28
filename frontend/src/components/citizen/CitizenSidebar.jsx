import React from "react";
import { useNavigate } from "react-router-dom";
import { FileText, RefreshCw, Edit } from "lucide-react";

const CitizenSidebar = () => {
  const navigate = useNavigate();

  const menu = [
    { name: "Registration", path: "/registration", icon: FileText },
    { name: "Amendment", path: "/amendments", icon: Edit },
    { name: "Renewal", path: "/renewal", icon: RefreshCw },
  ];

  return (
    <div className="min-h-screen w-[400px] bg-gray-800/80 backdrop-blur-md rounded-3xl px-6 py-8 shadow-xl border border-gray-600">

      {/* Title */}
      <h2 className="text-2xl text-white font-semibold text-center mb-10 tracking-wide">
        Dashboard
      </h2>

      {/* Menu */}
      <div className="flex flex-col gap-4">
        {menu.map((item, index) => {
          const Icon = item.icon;
          return (
            <button
              key={index}
              onClick={() => navigate(item.path)}
              className="
                flex items-center gap-4 px-10 py-5 rounded-xl
                text-gray-300 transition-all duration-300
                hover:bg-gray-700 hover:text-white
                hover:translate-x-2
                group
              "
            >
              <Icon className="w-5 h-5 text-gray-400 group-hover:text-white transition" />

              <span className="font-medium">{item.name}</span>

              {/* Left accent bar */}
              <span className="
                absolute left-0 h-0 w-1 bg-blue-500 rounded-r
                group-hover:h-6 transition-all duration-300
              "></span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default CitizenSidebar;