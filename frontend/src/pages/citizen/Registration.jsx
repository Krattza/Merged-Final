import React from "react";
import RegistrationForm from "../../components/citizen/registration/RegistrationForm";
import RegistrationHeader from "../../components/citizen/registration/RegistrationHeader";
import CitizenNavbar from "@/components/citizen/CitizenNavbar";

const Registration = ({firstName}) => {
  return (
    <div className="min-h-screen bg-gray-50">
        <div className="mb-4">
            <CitizenNavbar firstName={firstName}/>
        </div>

      <div className="max-w-5xl mx-auto">
        
        <RegistrationHeader />
        <RegistrationForm />
      </div>
      
    </div>
  );
};

export default Registration;