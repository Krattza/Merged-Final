import RenewalEsign from "@/components/citizen/renewals/RenewalEsign";
import RenewalFinalForm from "@/components/citizen/renewals/RenewalFinalForm";
import RenewalPayment from "@/components/citizen/renewals/RenewalPayment";
import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";

const Renewal = () => {
  const [renewalYears, setRenewalYears] = useState(1);
  const [pdfUrl, setPdfUrl] = useState("");
  const [formDataTwo, setFormDataTwo] = useState({});

  const [searchParams, setSearchParams] = useSearchParams();

  const step = Number(searchParams.get("step")) || 1;

  const goToStep = (newStep) => {
    setSearchParams({ step: newStep });
  };

  useEffect(() => {
  async function syncWithBackend() {
    try {
      let res = await fetch("http://localhost:8500/api/renewals/progress", {
        credentials: "include",
      });

      if (res.status === 401) {
        const refreshRes = await fetch(
          "http://localhost:8500/api/users/refresh",
          {
            method: "POST",
            credentials: "include",
          }
        );

        if (!refreshRes.ok) return;

        res = await fetch("http://localhost:8500/api/renewals/progress", {
          credentials: "include",
        });
      }

      const data = await res.json();

      // normalize like you did before
      const normalize = (action) =>
        action.toLowerCase().replace(/\s+/g, "_");

      const action = normalize(data.action);

      const actionToStepMap = {
        edit: 1,
        payment: 2,
        esign: 3,
        download_application: 4,
        completed: 5,
      };

      const backendStep = actionToStepMap[action] || 1;

      const urlStep = Number(searchParams.get("step"));

      if (urlStep !== backendStep) {
        setSearchParams({ step: backendStep });
      }

    } catch (e) {
      console.log(e);
    }
  }

  syncWithBackend();
}, []);

  async function onSubmit() {
    try {
      const res = await fetch("http://localhost:8500/api/renewals/create", {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          application_id: Number(formDataTwo.application_id),
          renewal_period: Number(renewalYears),
        }),
      });

      const data = await res.json();
      console.log(data);
      goToStep(2);
    } catch (e) {
      console.log(e);
    }
  }

  useEffect(() => {
    async function getRegistrationForm() {
      let res = await fetch("http://localhost:8500/api/forms/current", {
        method: "GET",
        credentials: "include",
      });

      if (res.status === 401) {
        let refreshRes = await fetch(
          "http://localhost:8500/api/users/refresh",
          {
            method: "POST",
            credentials: "include",
          },
        );

        if (!refreshRes.ok) {
          alert("Session Expired, Log in again");
        }
      }

      res = await fetch("http://localhost:8500/api/forms/current", {
        method: "GET",
        credentials: "include",
      });

      if (!res.ok) {
        alert("Data not fetched");
      }

      const result = await res.json();
      const formData = result.data;
      setFormDataTwo(result.data);

      const pdfRes = await fetch("http://localhost:8500/api/forms/final-pdf", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          formData: formData,
        }),
        credentials: "include",
      });

      if (!pdfRes.ok) {
        alert("No Pdf found");
      }

      const pdfResult = await pdfRes.json();
      setPdfUrl(`http://localhost:8500${pdfResult.pdf_url}`);
    }

    getRegistrationForm();
  }, []);

  // 🔥 Steps UI
  const steps = ["Review", "Payment", "E-Sign", "Complete"];

  return (
    <div className="min-h-screen bg-[#0F172A] text-white p-6">

      <div className="max-w-5xl mx-auto">

        {/* 🔥 Stepper */}
        <div className="mb-10">
          <div className="flex justify-between items-center">
            {steps.map((label, index) => {
              const current = index + 1;

              return (
                <div key={index} className="flex-1 flex items-center">
                  
                  <div
                    className={`
                      w-8 h-8 flex items-center justify-center rounded-full text-sm font-medium
                      ${step >= current 
                        ? "bg-blue-500 text-white" 
                        : "bg-white/10 text-gray-400"}
                    `}
                  >
                    {current}
                  </div>

                  <span className="ml-2 text-xs hidden md:block">
                    {label}
                  </span>

                  {index !== steps.length - 1 && (
                    <div className="flex-1 h-[2px] mx-2 bg-white/10">
                      <div
                        className={`h-full ${
                          step > current ? "bg-blue-500" : ""
                        }`}
                      />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* 🔥 Card Container */}
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-xl">

          {step === 1 && (
            <div>

              {/* Title */}
              <h1 className="text-xl font-semibold mb-6 text-white/90">
                Renewal Application
              </h1>

              {/* PDF Preview */}
              {pdfUrl && (
                <div className="rounded-xl overflow-hidden border border-white/10 mb-6">
                  <iframe
                    src={pdfUrl}
                    width="100%"
                    height="500px"
                    title="PDF"
                    className="bg-white"
                  />
                </div>
              )}

              {/* Form Section */}
              <div className="flex flex-col md:flex-row items-start md:items-end gap-4">

                <div className="flex-1">
                  <label className="block mb-2 text-sm text-gray-300">
                    Renewal Period
                  </label>

                  <select
  value={renewalYears}
  onChange={(e) => setRenewalYears(Number(e.target.value))}
  className="
    w-full px-4 py-3 rounded-xl
    bg-[#1E293B] border border-white/10
    text-white
    outline-none
    focus:ring-2 focus:ring-blue-500
  "
>
  <option className="bg-[#1E293B] text-white" value={1}>1 Year</option>
  <option className="bg-[#1E293B] text-white" value={2}>2 Years</option>
  <option className="bg-[#1E293B] text-white" value={3}>3 Years</option>
  <option className="bg-[#1E293B] text-white" value={4}>4 Years</option>
  <option className="bg-[#1E293B] text-white" value={5}>5 Years</option>
</select>
                </div>

                <button
                  onClick={onSubmit}
                  className="
                    px-6 py-3 rounded-xl
                    bg-blue-500 hover:bg-blue-600
                    transition font-medium
                    shadow-lg shadow-blue-500/20
                  "
                >
                  Continue
                </button>

              </div>
            </div>
          )}

          {step === 2 && <RenewalPayment goToStep={goToStep} />}
          {step === 3 && <RenewalEsign goToStep={goToStep} />}
          {step === 4 && <RenewalFinalForm goToStep={goToStep} />}

        </div>
      </div>
    </div>
  );
};

export default Renewal;