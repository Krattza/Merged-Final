import React from "react";

const OperationsForm = ({ register }) => {
  return (
    <div className="bg-white text-black shadow-sm rounded-xl p-8">
      <h2 className="text-xl font-semibold mb-6">Operations</h2>

      <div className="grid grid-cols-2 gap-6">

        <input placeholder="Industry Type" {...register("industry_type")} className="input input-bordered w-full bg-white text-black" />

        <div>
          <label>Hazardous Process</label>
          <select {...register("hazardous_process")} className="input input-bordered w-full bg-white text-black">
            <option value="">Select</option>
            <option value="true">Yes</option>
            <option value="false">No</option>
          </select>
        </div>

        <textarea
          placeholder="Hazard Description"
          {...register("hazard_description")}
          className="input input-bordered w-full bg-white text-black col-span-2"
        />

        <input type="number" placeholder="Power Load" {...register("power_load")} className="input input-bordered w-full bg-white text-black" />

        <input type="number" placeholder="Machinery Count" {...register("machinery_count")} className="input input-bordered w-full bg-white text-black" />

        <div>
          <label>Boiler Installed</label>
          <select {...register("boiler_installed")} className="input input-bordered w-full bg-white text-black">
            <option value="">Select</option>
            <option value="true">Yes</option>
            <option value="false">No</option>
          </select>
        </div>

        <input placeholder="Boiler Type" {...register("boiler_type")} className="input input-bordered w-full bg-white text-black"/>

      </div>
    </div>
  );
};

export default OperationsForm;