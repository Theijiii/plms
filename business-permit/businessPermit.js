import express from "express";
import { businessPool } from "../dbPools.js";

const router = express.Router();

router.get("/admin/businesspermit/applications", async (req, res) => {
  try {
    const [rows] = await businessPool.query(
      `SELECT 
         business_id AS id,
         business_name,
         owner_name,
         city,
         barangay,
         permit_no,
         status,
         created_at
       FROM business_information
       ORDER BY created_at DESC`
    );
    res.json(rows);
  } catch (err) {
    console.error("Business Permit Service error:", err);
    res.status(500).json({ error: "Failed to fetch business permits" });
  }
});

export default router;
