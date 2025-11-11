import pool from "../db/connection.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { ApiError } from "../utils/ApiError.js";

export const addStudent = asyncHandler(async (req, res) => {
  const { name, rollno, gender, year, age, blood_group, phone_no } = req.body;

  if (!name || !rollno || !gender || !year || !age || !blood_group || !phone_no) {
    throw new ApiError(400, "All fields are required");
  }

  const [result] = await pool.query(
    "INSERT INTO students (name, rollno, gender, year, age, blood_group, phone_no) VALUES (?, ?, ?, ?, ?, ?, ?)",
    [name, rollno, gender, year, age, blood_group, phone_no]
  );

  if (result.affectedRows === 0) {
    throw new ApiError(500, "Failed to add student");
  }

  res.status(201).json(new ApiResponse(201, result, "Student added successfully"));
});
