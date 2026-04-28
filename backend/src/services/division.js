import { insertRecord, findRecords, deleteRecord, updateRecord } from "./base.js";

// ✅ Create
export const createDivisionService = async (divisionName) => {
    if (!divisionName || divisionName.trim() === "") {
        throw new Error("Division name is required");
    }
    return await insertRecord("factorySync.dbo.mst_division", { division_name: divisionName });
};

// ✅ Get all
export const getAllDivisionService = async () => {
    return await findRecords("factorySync.dbo.mst_division");
};

// ✅ Get by id
export const getDivisionByIdService = async (id) => {
    const result = await findRecords("factorySync.dbo.mst_division", { id });
    return result[0] ?? null;
};

// ✅ Delete
export const deleteDivisionByIdService = async (id) => {
    return await deleteRecord("factorySync.dbo.mst_division", { id });
};

// ✅ Deactivate (set isActive = 0)
export const updateDivisionByIdService = async (id,isActive) => {
    return await updateRecord(
        "factorySync.dbo.mst_division",
        { isActive: isActive },   // fields to update — false → sql.Bit → 0
        { id }                 // condition
    );
};
