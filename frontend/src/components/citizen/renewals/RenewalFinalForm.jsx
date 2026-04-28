import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';


const RenewalFinalForm = () => {
   const navigate = useNavigate()
  
    const dummySignature = {
      signature: `
        Digitally Signed by Pikachu Square
          Date: 16/04/2026
          Application ID: 998726
          Reason: Factory Registration Approval
          Location: India
          `,
    };
    const [pdfUrl, setPdfUrl] = useState("");
  
    async function handleSubmit() {
       try {
            const res = await fetch(
              "http://localhost:8500/api/renewals/log",
              {
                method: "POST",
                credentials: "include",
                headers: {
                  "Content-Type": "application/json",
                },
                body: JSON.stringify({
                  action: "Submitted",
                  status: 'Completed'
                }),
              },
            );
  
            // Object { success: true, signature: "\nDigitally Signed by Pikachu Square\nDate: 16/4/2026, 1:19:53 pm\nApplication ID: 1\nReason: Factory Registration Approval\nLocation: India\n  " }
            alert('Form Submitted Succesfully')
            navigate('/citizen')
  
          } catch (e) {
            console.log(e);
          }
    }
  
  
    // just make a useEffect to get the full pdf with signature in it.
  
    useEffect(() => {
      async function getApplicationPDF() {
        try {
          // a get request to get form ddata
          const response = await fetch(
            "http://localhost:8500/api/forms/current",
            {
              credentials: "include",
            },
          );
  
          // why do we do await responose.json()
          const result = await response.json();
          console.log(result.data);
  
          if (response) {
            const postResponse = await fetch(
              "http://localhost:8500/api/forms/final-pdf",
              {
                method: "POST",
                credentials: "include",
                headers: {
                  "Content-Type": "application/json",
                },
                body: JSON.stringify({
                  formData: result.data,
                  dummySignature: dummySignature,
                }),
              },
            );
            const data = await postResponse.json();
            console.log(data)
            setPdfUrl(`http://localhost:8500${data.pdf_url}`);
          }
        } catch (e) {
          console.log(e);
        }
      }
  
      getApplicationPDF();
    }, []);
  
    const handleDownload = () => {
      if (!pdfUrl) return;
  
       const link = document.createElement("a");
    link.href = pdfUrl;
    link.download = "application.pdf";
    link.click();
  
      // const link = document.createElement("a");
      // link.href = pdfUrl;
      // link.download = "application.pdf"; // filename
      // document.body.appendChild(link);
      // link.click();
      // document.body.removeChild(link);
    };
  
    // const response = await fetch('http://localhost:8500/api/forms/final-pdf',  {
    //         method: 'POST',
    //         credentials: 'include',
    //         body: JSON.stringify({
    //           dummySignature: dummySignature
    //         })
    //       })
    return (
      <>
        <div>
          <h1>FullSigned</h1>
  
          {pdfUrl && (
            <iframe src={pdfUrl} width="100%" height="600px" title="PDF"/>
          )}
  
          <div className="flex justify-between">
             <button className="p-4 bg-black text-white" onClick={handleDownload} type="button">
            Download Application
          </button>
          <button onClick={handleSubmit} className="p-4 bg-black text-white">
            Submit
          </button>
          </div>
        </div>
      </>
    );
}

export default RenewalFinalForm