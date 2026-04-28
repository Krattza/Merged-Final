import React, { useEffect, useState } from "react";
import { useFormContext } from "react-hook-form";

const AmendmentCard = ({setOriginalData}) => {
  const getFileUrl = (path) => (path ? `http://localhost:8500${path}` : null);

  const { register, reset } = useFormContext();

  const lockedFields = [
    "factory_name",
    "factory_phone",
    "owner_name",
    "owner_email",
    "owner_mobile",
    "owner_pan",
    "owner_aadhar",
    "owner_gender",
    "power_load",
    "machinery_count",
    "boiler_installed",
    "aadhar_doc",
    "pan_doc",
  ];

  const [formData, setFormData] = useState(null);

  useEffect(() => {
    async function getFormData() {
      try {
        let response = await fetch("http://localhost:8500/api/forms/current", {
          method: "GET",
          credentials: "include",
        });

        console.log(response);

        if (!response.ok && response.status === 401) {
          // Possible session expired

          const refreshResponse = await fetch(
            "http://localhost:8500/api/users/refresh",
            { method: "POST", credentials: "include" },
          );

          if (!refreshResponse.ok) {
            alert("Session expired. Please login again.");
            return;
          }

          response = await fetch("http://localhost:8500/api/forms/current", {
            method: "GET",
            credentials: "include",
          });
        }

        if (!response.ok) {
          throw new Error("Failed to fetch form data");
        }

        const result = await response.json();
        console.log(result.data);
        setOriginalData(result.data);
        setFormData(result.data);
      } catch (e) {
        console.log(e);
      }
    }

    getFormData();
  }, []);

  useEffect(() => {
    console.log("Form Data: ", formData);
    if (formData) {
      const formattedData = {
        ...formData,
        hazardous_process: String(formData.hazardous_process),
        safety_officer: String(formData.safety_officer),
        boiler_installed: String(formData.boiler_installed),
        shifts: String(formData.shifts),
      };
      reset(formattedData);
    }
  }, [formData]);

  if (!formData) return <div>Loading...</div>;
  const onSubmit = (data) => {
    console.log("Edited Data:", data);
  };

  return (
    <div>
      {formData && (
        <>
          <div className="bg-white shadow-sm rounded-xl p-8">
            <h2 className="text-xl font-semibold text-black mb-6">
              Factory Information
            </h2>

            <div className="grid grid-cols-2 gap-6">
              {/* Factory Name */}
              <div className="col-span-2">
                <label className="block text-black  text-sm mb-1">
                  Factory Name *
                </label>
                <input
                  type="text"
                  {...register("factory_name", { required: true })}
                  className="w-full border text-black rounded-md px-3 py-2"
                  disabled={lockedFields.includes("factory_name")}
                />
              </div>

              {/* Address */}
              <div className="col-span-2">
                <label className="block text-black  text-sm mb-1">
                  Address
                </label>
                <textarea
                  {...register("factory_address")}
                  className="w-full border text-black rounded-md px-3 py-2"
                  disabled={lockedFields.includes("factory_address")}
                />
              </div>

              {/* Pincode */}
              <div>
                <label className="block text-black text-sm mb-1">Pincode</label>
                <input
                  type="number"
                  {...register("factory_pincode")}
                  disabled={lockedFields.includes("factory_pincode")}
                  className="w-full border text-black rounded-md px-3 py-2"
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-black text-sm mb-1">
                  Factory Email
                </label>
                <input
                  type="email"
                  {...register("factory_email")}
                  disabled={lockedFields.includes("factory_email")}
                  className="w-full border text-black rounded-md px-3 py-2"
                />
              </div>

              {/* Phone */}
              <div>
                <label className="block text-black text-sm mb-1">Phone</label>
                <input
                  type="tel"
                  {...register("factory_phone")}
                  disabled={lockedFields.includes("factory_phone")}
                  className="w-full border text-black rounded-md px-3 py-2"
                />
              </div>

              {/* Factory Type */}
              <div>
                <label className="block text-black text-black text-sm mb-1">
                  Factory Type
                </label>
                <select
                  {...register("factory_type")}
                  disabled={lockedFields.includes("factory_type")}
                  className="w-full border text-black rounded-md px-3 py-2"
                >
                  <option value="">Select</option>
                  <option value="Private">Private</option>
                  <option value="Government">Government</option>
                  <option value="Partnership">Partnership</option>
                </select>
              </div>

              {/* Nature of Work */}
              <div className="col-span-2">
                <label className="text-black blocktext-black text-sm mb-1">
                  Nature of Work
                </label>
                <textarea
                  {...register("nature_of_work")}
                  className="w-full text-black border rounded-md px-3 py-2"
                  disabled={lockedFields.includes("nature_of_work")}
                />
              </div>

              {/* Production Capacity */}
              <div>
                <label className="block text-black text-sm mb-1">
                  Production Capacity
                </label>
                <input
                  type="number"
                  {...register("production_capacity")}
                  className="w-full border text-black rounded-md px-3 py-2"
                  disabled={lockedFields.includes("production_capacity")}
                />
              </div>

              {/* Working Hours */}
              <div>
                <label className="block text-black text-sm mb-1">
                  Working Hours
                </label>
                <input
                  type="number"
                  {...register("working_hours")}
                  className="w-full border text-black rounded-md px-3 py-2"
                  disabled={lockedFields.includes("working_hours")}
                />
              </div>

              {/* Shifts (Radio) */}
              <div className="col-span-2">
                <label className="block text-black text-sm mb-2">Shifts</label>

                <div className="flex text-black gap-6">
                  <label>
                    <input type="radio" value="1" {...register("shifts")} /> 1
                  </label>

                  <label>
                    <input type="radio" value="2" {...register("shifts")} /> 2
                  </label>

                  <label>
                    <input type="radio" value="3" {...register("shifts")} /> 3
                  </label>
                </div>
              </div>
            </div>
          </div>
          {/* -------------------Owner Details Form--------------------------------- */}

          <div className="bg-white text-black shadow-sm rounded-xl p-8">
            <h2 className="text-xl font-semibold text-gray-800 mb-6">
              Owner Information
            </h2>

            <div className="grid grid-cols-2 gap-6">
              {/* Owner Name */}
              <div className="col-span-2">
                <label className="block text-sm mb-1">Owner Name *</label>
                <input
                  type="text"
                  {...register("owner_name", { required: true })}
                  className="w-full border rounded-md px-3 py-2"
                  disabled={lockedFields.includes("owner_name")}
                />
              </div>

              {/* Owner Email */}
              <div className="col-span-2">
                <label className="block text-sm mb-1">Owner Email</label>
                <input
                  type="email"
                  {...register("owner_email")}
                  className="w-full border rounded-md px-3 py-2"
                  disabled={lockedFields.includes("owner_email")}
                />
              </div>

              {/* Owner Mobile */}
              <div>
                <label className="block text-sm mb-1">Owner Mobile</label>
                <input
                  type="tel"
                  {...register("owner_mobile")}
                  className="w-full border rounded-md px-3 py-2"
                  disabled={lockedFields.includes("owner_mobile")}
                />
              </div>

              {/* Owner Aadhar */}
              <div>
                <label className="block text-sm mb-1">Aadhar Number</label>
                <input
                  type="text"
                  {...register("owner_aadhar")}
                  className="w-full border rounded-md px-3 py-2"
                  disabled={lockedFields.includes("owner_aadhar")}
                />
              </div>

              {/* Owner PAN */}
              <div>
                <label className="block text-sm mb-1">PAN Number</label>
                <input
                  type="text"
                  {...register("owner_pan")}
                  className="w-full border rounded-md px-3 py-2"
                  disabled={lockedFields.includes("owner_pan")}
                />
              </div>

              {/* DOB */}
              {/* <div>
          <label className="block text-sm mb-1">Date Of Birth</label>
          <input
            type="date"
            {...register("owner_dob")}
            className="w-full border rounded-md px-3 py-2"
          />
        </div> */}

              {/* Gender */}
              <div>
                <label className="block text-sm mb-1">Gender</label>
                <select
                  {...register("owner_gender")}
                  className="w-full border rounded-md px-3 py-2"
                >
                  <option value="">Select</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                </select>
              </div>
            </div>
          </div>

          {/* ----------------- Workers Form -------------- */}

          <div className="bg-white shadow-sm rounded-xl p-8">
            <h2 className="text-xl text-black font-semibold mb-6">Workers</h2>

            <div className="grid grid-cols-2 gap-6">
              <input
                type="number"
                placeholder="Male Workers"
                {...register("male_workers")}
                disabled={lockedFields.includes("male_workers")}
                className="input input-bordered w-full bg-white text-black"
              />
              <input
                type="number"
                placeholder="Female Workers"
                {...register("female_workers")}
                disabled={lockedFields.includes("female_workers")}
                className="input input-bordered w-full bg-white text-black"
              />

              <input
                type="number"
                placeholder="Contract Workers"
                {...register("contract_workers")}
                disabled={lockedFields.includes("contract_workers")}
                className="input input-bordered w-full bg-white text-black"
              />
              <input
                type="number"
                placeholder="Supervisors"
                {...register("supervisors")}
                disabled={lockedFields.includes("supervisors")}
                className="input input-bordered w-full bg-white text-black"
              />

              <div className="col-span-2">
                <label className="text-black">Safety Officer Available</label>
                <select
                  {...register("safety_officer")}
                  className="input input-bordered w-full bg-white text-black"
                >
                  <option value="">Select</option>
                  <option value="true">Yes</option>
                  <option value="false">No</option>
                </select>
              </div>
            </div>
          </div>

          {/* -----------------------Operations Form - -- -- - - --  - --- -  --  */}
          <div className="bg-white text-black shadow-sm rounded-xl p-8">
            <h2 className="text-xl font-semibold mb-6">Operations</h2>

            <div className="grid grid-cols-2 gap-6">
              <div>
                <label>Industry Type</label>
                <input
                  placeholder="Industry Type"
                  {...register("industry_type")}
                  className="input input-bordered w-full bg-white text-black"
                />
              </div>
              <div>
                <label>Hazardous Process</label>
                <select
                  {...register("hazardous_process")}
                  className="input input-bordered w-full bg-white text-black"
                >
                  <option value="">Select</option>
                  <option value="true">Yes</option>
                  <option value="false">No</option>
                </select>
              </div>
              <div>
                <label>Hazard Description</label>
                <textarea
                  placeholder="Hazard Description"
                  {...register("hazard_description")}
                  className="input input-bordered w-full bg-white text-black col-span-2"
                />
              </div>
              <div>
                <label>Power Load</label>
                <input
                  type="number"
                  placeholder="Power Load"
                  {...register("power_load")}
                  disabled={lockedFields.includes("power_load")}
                  className="input input-bordered w-full bg-white text-black"
                />
              </div>
              <div>
                <label>Machinery Count</label>
                <input
                  type="number"
                  placeholder="Machinery Count"
                  {...register("machinery_count")}
                  disabled={lockedFields.includes("machinery_count")}
                  className="input input-bordered w-full bg-white text-black"
                />
              </div>

              <div>
                <label>Boiler Installed</label>
                <select
                  {...register("boiler_installed")}
                  disabled={lockedFields.includes("boiler_installed")}
                  className="input input-bordered w-full bg-white text-black"
                >
                  <option value="">Select</option>
                  <option value="true">Yes</option>
                  <option value="false">No</option>
                </select>
              </div>

              <div>
                <label>Boiler Type</label>
                <input
                  placeholder="Boiler Type"
                  {...register("boiler_type")}
                  className="input input-bordered w-full bg-white text-black"
                />
              </div>
            </div>
          </div>

          {/* Doucmetns formm */}

          <div className="bg-white shadow-sm rounded-xl p-8">
            <h2 className="text-xl text-black font-semibold mb-6">Documents</h2>

            <div className="grid grid-cols-2 gap-6">
              {/* Aadhar */}
              {!formData?.aadhar_doc && (
                <div className="col-span-2">
                  <label className="block text-sm mb-1">Aadhar Document</label>
                  <input
                    type="file"
                    {...register("aadhar_doc")}
                    className="input input-bordered w-full bg-white text-black"
                    disabled={lockedFields.includes("aadhar_doc")}
                  />
                </div>
              )}

              {formData?.aadhar_doc && (
                <div>
                  <a
                    href={getFileUrl(formData.aadhar_doc)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 underline block mb-2"
                    disabled={lockedFields.includes("aadhar_doc")}
                  >
                    View Uploaded Aadhar
                  </a>
                  {!lockedFields.includes("pan_doc") && (
                    <input
                      type="file"
                      accept=".pdf,.jpg,.jpeg,.png"
                      {...register("pan_doc")}
                      className="block w-full border p-2 rounded"
                    />
                  )}
                </div>
              )}

              {/* PAN */}

              {formData?.pan_doc && (
                <div>
                  <a
                    href={getFileUrl(formData?.pan_doc)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 underline block mb-2"
                    disabled={lockedFields.includes("aadhar_doc")}
                  >
                    View Uploaded Pan
                  </a>

                  {/* Upload new file */}
                  {!lockedFields.includes("pan_doc") && (
                    <input
                      type="file"
                      accept=".pdf,.jpg,.jpeg,.png"
                      {...register("pan_doc")}
                      className="block w-full border p-2 rounded"
                    />
                  )}
                </div>
              )}

              {!formData?.pan_doc && (
                <div className="col-span-2">
                  <label className="block text-sm mb-1">PAN Document</label>
                  <input
                    type="file"
                    {...register("pan_doc")}
                    className="input input-bordered w-full bg-white text-black"
                    disabled={lockedFields.includes("aadhar_doc")}
                  />
                </div>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default AmendmentCard;
