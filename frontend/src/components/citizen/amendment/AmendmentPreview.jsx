import React, { useEffect, useState } from "react";

const AmendmentPreview = ({goToStep}) => {
  const [formData, setFormData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [pdfUrl, setPdfUrl] = useState("");

  useEffect(() => {
  const fetchCurrentData = async () => {
    try {
      let res = await fetch("http://localhost:8500/api/forms/current", {
        method: "GET",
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

        if (!refreshRes.ok) {
          throw new Error("Session expired. Please login again.");
        }

        // 🔥 Retry SAME request → overwrite res
        res = await fetch("http://localhost:8500/api/forms/current", {
          method: "GET",
          credentials: "include",
        });
      }

      if (!res.ok) {
        throw new Error("Failed to fetch data");
      }

      

      const result = await res.json();
      console.log(result.data);
      setFormData(result.data);

      // Hit get-pdf endpoint
      let pdfRes = await fetch("http://localhost:8500/api/forms/get-pdf", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
          body: JSON.stringify(result.data),
      });

      if(!pdfRes.ok) {
        throw new Error("Failed to fecth pdf");
      }

      const pdfResult = await pdfRes.json()

      console.log(pdfResult.pdf_url)
      setPdfUrl(`http://localhost:8500${pdfResult.pdf_url}`)
      
    } catch (error) {
      console.error("Error fetching form data:", error.message);
    } finally {
      setLoading(false);
    }
  };

  fetchCurrentData();
}, []);

 const handleMakeEdit = () => {
    goToStep(1); 
  };

   const handleMakePayment = () => {
    goToStep(3); 
  };


  if (loading) return <div>Loading...</div>;

  return (
    <div>
      <h2>Amendment Preview</h2>
      {pdfUrl && (
        <iframe src={pdfUrl} width="100%" height="600px" title="PDF" />
      )}

      <div className="flex justify-between">
        <button onClick={handleMakeEdit} className='px-4 py-4 font-semibold bg-white text-black'>Make Edits</button> 
        <button onClick= {handleMakePayment} className='px-4 py-4 font-semibold bg-white text-black'>Make Payments</button> 
      </div>
    </div>

  );
};

export default AmendmentPreview;