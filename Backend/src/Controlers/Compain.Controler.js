import { asyncHandler } from "../Utiles/AsyncHandler.js";
import { ApiError } from "../Utiles/ApiError.js";
import { Apiresponse } from "../Utiles/ApiResponse.js";
import { Compain } from "../Models/Compain.Models.js";
import mongoose from "mongoose";
const CompainAdd = asyncHandler(async (req, res) => {
  try {
    const {
      name,
      audience,
      subject,
      Status,
    } = req.body;
    if (
      !name ||
      !subject 
    ) {
     throw new ApiError(400, "All fields are required");
    }   
    const compain = await Compain.create({
      name,
      audience,
      subject,
      Status ,
    });
    return res
      .status(201)
      .json(new Apiresponse(201, compain, "Compain added successfully"));
  } catch (error) {
    const status = error.statusCode || 500;
    return res.status(status).json(new Apiresponse(status, null, error.message || "Failed to add compain"));
  }
});

// ===================== Get All Products for admin and home =====================
const listOfcompains = asyncHandler(async (req, res) => {
  try {
    const compains = await Compain.find();
    if(compains.length===0){
      throw new ApiError(404,"No compains found");
    }

    return res
      .status(302)
      .json(new Apiresponse(302, compains, "Compains fetched successfully"));
  } catch (error) {
    const status = error.statusCode || 500;
    return res.status(status).json(new Apiresponse(status, null, error.message || "Failed to fetch compains"));
  }
});

// ===================== Get Single Product to admin with full detail of farmer =====================
const SingleCompain = asyncHandler(async (req, res) => {
  try {
    const { CompainID } = req.params;
    

    if (!mongoose.isValidObjectId(CompainID)) {
      throw new ApiError(400,"Invalid Compain ID");
    }

    const compain = await Compain.findById(CompainID);

    if (!compain) {
      throw new ApiError(404,"Compain is not found")
    }

    return res
      .status(302)
      .json(new Apiresponse(302, compain, "Compain fetched successfully"));
  } catch (error) {
    const status = error.statusCode || 500;
    return res.status(status).json(new Apiresponse(status, null, error.message|| "Something went wrong when fatching a compain"));
  }
});


// ===================== Delete Product =====================
const RemoveCompains = asyncHandler(async (req, res) => {
      const { CompainID } = req.params;
    try {  
    if (!mongoose.isValidObjectId(CompainID)) {
        throw new ApiError(400, "Invalid Compain ID");
    }

    const compain = await Compain.findById(CompainID);

    if (!compain) {
      throw new ApiError(404, "Compain is not found");
    }

    await Compain.findByIdAndDelete(CompainID);

    return res
      .status(205)
      .json(new Apiresponse(205, null, "Compain deleted successfully"));
  } catch (error) {
    const status = error.statusCode || 500;
    return res.status(status).json(new Apiresponse(status, null, error.message|| " something went wrong when deleting a compain"));
  }
});

export {
  listOfcompains,
  SingleCompain,
  CompainAdd,
  RemoveCompains,
};

