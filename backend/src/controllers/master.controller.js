import sql from "mssql/msnodesqlv8.js";
import { connectDB, getPool } from "../config/db2.js";


export const getMasterCityData = async ()=> {
    const pool = await connectDB();
    const result = await pool.request().query(`
        SEELCT *  FROM factorySync.dbo.mst_division where isActive=1
        `);
        console.log(result)
    
}
export const getMasterDivisionData = async ()=> {

}