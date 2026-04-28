import React from "react";
import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { useSearchParams } from "react-router-dom";

import DeclarationForm from "./registrationForm/DeclarationForm";
import DocumentsForm from "./registrationForm/DocumentsForm";
import FactoryInfoForm from "./registrationForm/FactoryInfoForm";
import OperationsForm from "./registrationForm/OperationsForm";
import OwnerDetailsForm from "./registrationForm/OwnerDetailsForm";
import WorkersForm from "./registrationForm/WorkersForm";

import PreviewCard from "../preview/PreviewCard";
import Payment from "../payments/Payment";
import ESign from "../esign/ESign";
import FullSigned from "../esign/FullSigned";

const actionToStepMap = {
  edit: 1,
  preview: 6,
  payment: 7,
  esign: 8,
  completed: 9,
};

const RegistrationForm = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [action, setAction] = useState("edit");
  const [formData, setFormData] = useState({});
  const [digitalSignature, setDigitalSignature] = useState({});
  const [searchParams, setSearchParams] = useSearchParams();

  const isPreview = step >= 6;

  useEffect(() => {
    async function syncWithBackend() {
      let res;
      try {
        res = await fetch("http://localhost:8500/api/applications/summary", {
          credentials: "include",
        });

        if (res.status === 401) {
          const refresh = await fetch(
            "http://localhost:8500//api/users/refresh",
            {
              method: "POST",
              credentials: "include",
            },
          );

          if (!refresh.ok) return;

          res = await fetch("http://localhost:8500//api/applications/summary", {
            credentials: "include",
          });
        }

        const data = await res.json();

        if (data.action === "Download Application") {
          data.action = "completed";
        }

        const backendAction = data.action || "edit";

        console.log(backendAction);

        const backendStep = actionToStepMap[backendAction];

        const urlStep = Number(searchParams.get("step"));

        if (urlStep !== backendStep) {
          setSearchParams({ step: backendStep });
        }

        setAction(backendAction);
        setStep(backendStep);
      } catch (e) {
        console.log(e);
      }
    }

    syncWithBackend();
  }, []);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      factory_type: "",
      hazardous_process: "",
      safety_officer: "",
      boiler_installed: "",
      shifts: "",
    },
  });

  const handleMakeEdit = () => {
    // make a post request for edit
    setStep(1);
  };

  const handlePayment = async () => {
    try {
      const res = await fetch("http://localhost:8500/api/applications/log", {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          action: "payment",
        }),
      });
      alert("Payment Successful");
      setStep((prev) => prev + 1);
    } catch (e) {
      console.log(e);
    }
  };

  const onSubmit = async (data) => {
    const createFormData = () => {
      const fd = new FormData();

      Object.keys(data).forEach((key) => {
        if (data[key] instanceof FileList) {
          fd.append(key, data[key][0]);
        } else {
          fd.append(key, data[key]);
        }
      });

      return fd;
    };

    try {
      let response = await fetch("http://localhost:8500/api/forms/register", {
        method: "POST",
        credentials: "include",
        body: createFormData(),
      });

      console.log(response);

      if (response.status === 401) {
        console.log("Access token expired, refreshing...");

        const refreshRes = await fetch(
          "http://localhost:8500/api/users/refresh",
          {
            method: "POST",
            credentials: "include",
          },
        );

        if (!refreshRes.ok) {
          alert("Session expired. Please login again.");
          return;
        }

        // retry original request
        response = await fetch("http://localhost:8500/api/forms/register", {
          method: "POST",
          credentials: "include",
          body: createFormData(),
        });
      }

      const result = await response.json();

      if (!response.ok) {
        console.error("Error:", result);
        alert(result.message || "Something went wrong");
        return;
      }

      try {
        const res = await fetch("http://localhost:8500/api/applications/log", {
          method: "POST",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            action: "preview",
          }),
        });
      } catch (e) {
        console.log(e);
      }

      console.log("Success:", result);
      alert("Form submitted successfully");
      setStep(6);
    } catch (error) {
      console.error("Fetch error:", error);
      alert("Server not reachable");
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="w-full bg-white text-black  shadow-sm rounded-xl p-8 min-h-[400px]"
    >
      {step === 1 && <FactoryInfoForm register={register} errors={errors} />}
      {step === 2 && <OwnerDetailsForm register={register} errors={errors} />}
      {step === 3 && <OperationsForm register={register} errors={errors} />}
      {step === 4 && <WorkersForm register={register} errors={errors} />}
      {step === 5 && <DocumentsForm register={register} errors={errors} />}
      {step === 6 && (
        <PreviewCard
          formData={formData}
          setFormData={setFormData}
          setStep={setStep}
        />
      )}
      {step === 7 && <Payment setStep={setStep} />}
      {step === 8 && (
        <ESign
          setStep={setStep}
          setDigitalSignature={setDigitalSignature}
          formData={formData}
        />
      )}
      {step === 9 && (
        <FullSigned formData={formData} digitalSignature={digitalSignature} />
      )}

      {!isPreview && (
        <div className="flex justify-between mt-6">
          {/* Prev */}
          <button
            type="button"
            onClick={() => setStep(step - 1)}
            disabled={step === 1}
            className="px-5 py-2 bg-gray-200 rounded-md disabled:opacity-50"
          >
            Previous
          </button>

          <button
            type="button"
            onClick={
              step === 5 ? handleSubmit(onSubmit) : () => setStep(step + 1)
            }
            disabled={step === 6}
            className="px-5 py-2 bg-black text-white rounded-md disabled:opacity-50"
          >
            {step === 5 ? "Preview" : "Next"}
          </button>
        </div>
      )}

      {step === 6 && (
        <div className="flex justify-between mt-6">
          <button
            onClick={handleMakeEdit}
            type="button"
            className="px-6 py-2 bg-black text-white rounded-md"
          >
            Make Edit
          </button>
          <button
            onClick={handlePayment}
            type="button"
            className="px-6 py-2 bg-black text-white rounded-md"
          >
            Make Payment
          </button>
        </div>
      )}
      {/* Submit Button */}
      {/* <div className="mt-6">
        <button
          type="submit"
          className="px-6 py-2 bg-black text-white rounded-md"
        >
          Submit
        </button>
      </div> */}
    </form>
  );
};

export default RegistrationForm;

{
  /* Next or Submit */
}
{
  /* {step < 6 ? (
          <button
            type="button"
            onClick={() => setStep(step + 1)}
            className="px-5 py-2 bg-black text-white rounded-md"
          >
            Next
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setStep(step + 1)}
            className={`px-5 py-2 rounded-md transition
    ${
      step === 5
        ? "Preview"
        : "Next"
    }`}
          >
            Next
          </button>
        )} */
}

//   const onSubmit = async (data) => {

//     const formData = new FormData();

// // append normal fields
// Object.keys(data).forEach((key) => {
//   if (data[key] instanceof FileList) {
//     formData.append(key, data[key][0]); // take first file
//   } else {
//     formData.append(key, data[key]);
//   }
// });

// for (let pair of formData.entries()) {
//   console.log(pair[0], pair[1]);
// }

//     try {
//       const response = await fetch("http://localhost:8500/api/forms/register", {
//         method: "POST",
//         credentials: "include", // since you're using cookies (CORS enabled)
//         body: formData,
//       });

//       const result = await response.json();

//       console.log(result);

//       if (response.status === 401) {
//   // call refresh
//   await fetch("http://localhost:8500/api/users/refresh", {
//     method: "POST",
//     credentials: "include",
//   });

//   // retry original request
//   const retryResponse = await fetch("/api/forms/register", {
//     method: "POST",
//     credentials: "include",
//     body: formData,
//   });

//   return retryResponse;
// }
//       if (!response.ok) {
//         console.error("Error:", result);
//         alert(result.message || "Something went wrong");
//         return;
//       }

//       console.log("Success:", result);
//       alert("Form submitted successfully");
//       navigate('/preview')
//     } catch (error) {
//       console.error("Fetch error:", error);
//       alert("Server not reachable");
//     }
//   };
