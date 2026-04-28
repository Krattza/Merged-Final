import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";


const AmendmentEsign = ({ goToStep, setDigitalSignature}) => {
  const navigate = useNavigate();

  const [pdfUrl, setPdfUrl] = useState("");
  const [formData, setFormData] = useState({});

  const [showOtpModal, setShowOtpModal] = useState(false);
  const [otp, setOtp] = useState("");

  async function handleEsign() {
    try {
      const response = await fetch("http://localhost:8500/api/esign/send-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          application_id: formData?.application_id,
          user_id: formData?.user_id,
          email: formData?.owner_email,
        }),
      });

      const text = await response.text();
      const data = JSON.parse(text);

      console.log(data);

      setShowOtpModal(true);
    } catch (e) {
      console.log(e);
    }
  }

  async function verifyOtp() {
    try {
      const res = await fetch("http://localhost:8500/api/esign/verify-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          application_id: formData?.application_id,
          otp,
        }),
      });

      const data = await res.json();
      console.log(data);

      if (data.success) {
        try {
          const res = await fetch(
            "http://localhost:8500/api/ammends/status",
            {
              method: "POST",
              credentials: "include",
              headers: {
                "Content-Type": "application/json",
              },
              body: JSON.stringify({
                action: "download application",
                status: 'pending'
              }),
            },
          );

          alert("OTP verified & document signed!");
          // Object { success: true, signature: "\nDigitally Signed by Pikachu Square\nDate: 16/4/2026, 1:19:53 pm\nApplication ID: 1\nReason: Factory Registration Approval\nLocation: India\n  " }
          setDigitalSignature(data.signature);
          setShowOtpModal(false);
          setOtp("");
          goToStep(5);

        } catch (e) {
          console.log(e);
        }

        // optionally refresh signed pdf
      } else {
        alert(data.error || "Verification failed");
      }
    } catch (e) {
      console.log(e);
    }
  }

  useEffect(() => {
    async function getApplicationPDF() {
      try {
        const response = await fetch(
          "http://localhost:8500/api/forms/current",
          { credentials: "include" },
        );

        const data = await response.json();

        const res = await fetch("http://localhost:8500/api/forms/get-pdf", {
          method: "POST",
          credentials: "include",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data.data),
        });

        setFormData(data.data);

        const dataTwo = await res.json();
        setPdfUrl(`http://localhost:8500${dataTwo.pdf_url}`);
      } catch (e) {
        console.log(e);
      }
    }

    getApplicationPDF();
  }, []);

  return (
    <>
      <h1>Esign</h1>

      {pdfUrl && (
        <iframe src={pdfUrl} width="100%" height="600px" title="PDF" />
      )}

      <button
        onClick={handleEsign}
        className="p-4 bg-black text-white"
        type="button"
      >
        Esign
      </button>

      {/* Otpp model */}
{/*      
      {showOtpModal && (
        <div className="fixed inset-0 !bg-black bg-opacity-100 flex items-center justify-center z-50">
          <div className="!bg-black p-6 rounded w-[300px] !text-white">
            <h2 className="text-lg font-bold mb-4">Enter OTP</h2>

            <input
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              className="border p-2 w-full mb-4 !text-black !bg-white placeholder-gray-500"
              placeholder="Enter 6-digit OTP"
            />

            <div className="flex justify-between">
              <button
                onClick={() => setShowOtpModal(false)}
                className="px-3 py-1 bg-gray-400 text-white"
              >
                Cancel
              </button>

              <button
                onClick={verifyOtp}
                className="px-3 py-1 bg-black text-white"
              >
                Verify
              </button>
            </div>
          </div>
        </div>
      )} */}


      {showOtpModal && (
  <div className=" force-modal  inset-0 z-[9999] flex items-center justify-center bg-black/70 !important">

    <div
      data-theme="light"
      className="w-[320px] rounded-xl p-6 shadow-xl 
                 !bg-white !text-black"
    >
      <h2 className="text-lg font-semibold mb-4 !text-black">
        Enter OTP
      </h2>

      <input
        value={otp}
        onChange={(e) => setOtp(e.target.value)}
        placeholder="Enter 6-digit OTP"
        className="w-full p-2 mb-4 rounded border 
                   !bg-white !text-black placeholder-gray-500"
      />

      <div className="flex gap-2">
        <button
          onClick={() => setShowOtpModal(false)}
          className="flex-1 py-2 rounded !bg-gray-300 !text-black"
        >
          Cancel
        </button>

        <button
          onClick={verifyOtp}
          className="flex-1 py-2 rounded !bg-black !text-white"
        >
          Verify
        </button>
      </div>
    </div>
  </div>
)}
    </>
  );
}

export default AmendmentEsign