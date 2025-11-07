// src/api/index.js
import axios from "axios";

const PYTHON_API = "http://localhost:8000"; // Flask backend (Python)

export const getPotentialConditions = async (symptoms) => {
  try {
    const response = await axios.post(`${PYTHON_API}/api/analyze`, {
      symptoms,
    });

    return response.data;
  } catch (error) {
    console.error("Error connecting to Python API:", error);
    return { success: false };
  }
};
