import AmendmentCard from "@/components/citizen/amendment/AmendmentCard";
import AmendmentEsign from "@/components/citizen/amendment/AmendmentEsign";
import AmendmentFinalForm from "@/components/citizen/amendment/AmendmentFinalForm";
import AmendmentPayment from "@/components/citizen/amendment/AmendmentPayment";
import AmendmentPreview from "@/components/citizen/amendment/AmendmentPreview";

import { useEffect, useState } from "react";
import { useForm, FormProvider } from "react-hook-form";
import { useSearchParams } from "react-router-dom";

const Amendments = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [originalData, setOriginalData] = useState({});
  const [finalData, setFinalData] = useState({});
  const [digitalSignature, setDigitalSignature] = useState({});

  const step = Number(searchParams.get("step")) || 1;

  const goToStep = (newStep) => {
    setSearchParams({ step: newStep });
  };

  useEffect(() => {
  async function syncWithBackend() {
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
          }
        );

        if (!refreshRes.ok) return;

        res = await fetch("http://localhost:8500/api/ammends/progress", {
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
        preview: 2,
        payment: 3,
        esign: 4,
        download_application: 5,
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

  const methods = useForm();

  // 🔥 Steps config
  const steps = [
    "Edit Details",
    "Preview",
    "Payment",
    "E-Sign",
    "Final Submit",
  ];

  const onSubmit = async (data) => {
    try {
      const formData = new FormData();

      Object.keys(data).forEach((key) => {
        if (data[key] instanceof FileList) {
          if (data[key].length > 0) {
            formData.append(key, data[key][0]);
          }
        } else {
          formData.append(key, data[key]);
        }
      });

      setFinalData(formData);

      const changes = [];

      Object.keys(data).forEach((key) => {
        const oldVal = originalData[key] ?? "";
        const newVal = data[key] ?? "";

        if (String(oldVal) !== String(newVal)) {
          changes.push({
            field: key,
            old_value: oldVal,
            new_value: newVal,
          });
        }
      });

      if (changes.length === 0) {
        alert("No changes made");
        return;
      }

      let res = await fetch("http://localhost:8500/api/forms/register", {
        method: "POST",
        credentials: "include",
        body: formData,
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
          alert("Session expired. Please login again.");
          return;
        }

        res = await fetch("http://localhost:8500/api/forms/register", {
          method: "POST",
          credentials: "include",
          body: formData,
        });
      }

      const result = await res.json();

      if (!res.ok) {
        alert(result.message || "Update failed");
        return;
      }

      // 🔥 API calls (kept same)
      await fetch("http://localhost:8500/api/ammends/version", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      await fetch("http://localhost:8500/api/ammends/changes", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ changes }),
      });

      await fetch("http://localhost:8500/api/ammends/status", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "preview",
          status: "pending",
        }),
      });

      goToStep(2);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <FormProvider {...methods}>
      <div className="min-h-screen bg-[#0F172A] text-white p-6">

        {/* Centered Container */}
        <div className="max-w-5xl mx-auto">

          {/*  Step Progress */}
          <div className="mb-10">
            <div className="flex justify-between items-center">
              {steps.map((label, index) => {
                const current = index + 1;

                return (
                  <div key={index} className="flex-1 flex items-center">
                    
                    {/* Step Circle */}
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

                    {/* Label */}
                    <span className="ml-2 text-xs hidden md:block">
                      {label}
                    </span>

                    {/* Line */}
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
              <form onSubmit={methods.handleSubmit(onSubmit)}>
            {step === 1 && (
                <div>
                <AmendmentCard setOriginalData={setOriginalData} />

                <div className="flex justify-end mt-6">
                  <button
                    type="submit"
                    className="
                      px-6 py-3 rounded-xl
                      bg-blue-500 hover:bg-blue-600
                      transition font-medium
                      shadow-lg shadow-blue-500/20
                    "
                  >
                    Save & Continue
                  </button>
                </div>
              </div>
            )}

            </form>

            {step === 2 && <AmendmentPreview goToStep={goToStep} />}
            {step === 3 && <AmendmentPayment goToStep={goToStep} />}
            {step === 4 && (
              <AmendmentEsign
                goToStep={goToStep}
                setDigitalSignature={setDigitalSignature}
              />
            )}
            {step === 5 && (
              <AmendmentFinalForm
                goToStep={goToStep}
                finalData={finalData}
                digitalSignature={digitalSignature}
              />
            )}

          </div>
        </div>
      </div>
    </FormProvider>
  );
};

export default Amendments;