import { deleteRecord, findRecords, insertRecord, updateRecord } from "./base.js"


export const  getAllOfficeService  = async()=> {
    try {
        const data = await findRecords("factorySync.dbo.mst_office");
        // console.log("--------------------- office data")
        return data
    } catch (error) {
        throw new Error("Error while fetching office data.")
    }
} 

export const creatOfficeService = async (data) => {
    try {
        console.log("data in service", data)
        if (!data) throw new Error("Enter data to create office");
        if (!data.officeName?.trim()) throw new Error("Please enter office name");
        if (!data.division?.trim()) throw new Error("Please enter division name");
        if (!data.district?.trim()) throw new Error("Please enter district name");
        if (!data.address?.trim()) throw new Error("Please enter office address");
        if (!data.area?.trim()) throw new Error("Please enter area");
        if (!data.pincode) throw new Error("Please enter valid pincode");

        const result = await insertRecord("factorySync.dbo.mst_office", data);

        console.log("Office created:", result);
        return result;

    } catch (error) {
        throw error; // important
    }
};

export const updateOfficeService = async(id)=> {
    try {
        if(!id) throw new Error("editService:- Id is required");
        return await  updateRecord("factorySync.dbo.mst_office", {isActive : false}, {id})

    } catch (error) {
        console.log("Error while updating office")
    }
}

export const deleteOfficeService = async (id) => {
   try {
      return await deleteRecord("factorySync.dbo.mst_office", { id });
   } catch (error) {
      console.log("Error while deleting office", error);
      throw error; // preserve SQL error details
   }
};