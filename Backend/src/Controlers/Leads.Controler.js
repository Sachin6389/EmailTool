import { asyncHandler } from "../Utiles/AsyncHandler.js";
import { ApiError } from "../Utiles/ApiError.js";
import { Apiresponse } from "../Utiles/ApiResponse.js";
import { Leads } from "../Models/Leads.Model.js";
import mongoose from "mongoose";
const LeadsAdd = asyncHandler(async (req, res) => {
  try {
    const {
      name,
      email,
      position,
      company,
    } = req.body;
    if (
      !name ||
      !email ||
      !position ||
      !company
    ) {
     throw new ApiError(400, "All fields are required");
    }   
    const existingLead = await Leads.findOne({ email });
    if (existingLead) {
      throw new ApiError(400, "Lead with this email already exists");
    }

    const lead = await Leads.create({
      name,
      email,
      position,
      company,
    });
    return res
      .status(201)
      .json(new Apiresponse(201, lead, "Lead added successfully"));
  } catch (error) {
    const status = error.statusCode || 500;
    return res.status(status).json(new Apiresponse(status, null, error.message || "Failed to add lead"));
  }
});

// ===================== Get All Products for admin and home =====================
const listOfleads = asyncHandler(async (req, res) => {
  try {
    const leads = await Leads.find();
    if(leads.length===0){
      throw new ApiError(404,"No leads found");
    }

    return res
      .status(302)
      .json(new Apiresponse(302, leads, "Leads fetched successfully"));
  } catch (error) {
    const status = error.statusCode || 500;
    return res.status(status).json(new Apiresponse(status, null, error.message || "Failed to fetch leads"));
  }
});

// ===================== Get Single Product to admin with full detail of farmer =====================
const SingleLead = asyncHandler(async (req, res) => {
  try {
    const { LeadID } = req.params;
    

    if (!mongoose.isValidObjectId(LeadID)) {
      throw new ApiError(400,"Invalid Lead ID");
    }

    const lead = await Leads.findById(LeadID);

    if (!lead) {
      throw new ApiError(404,"Lead is not found")
    }

    return res
      .status(302)
      .json(new Apiresponse(302, lead, "Lead fetched successfully"));
  } catch (error) {
    const status = error.statusCode || 500;
    return res.status(status).json(new Apiresponse(status, null, error.message|| "Something went wrong when fatching a lead"));
  }
});

// ===================== Update Product both update =====================
const UpdateLeads = asyncHandler(async (req, res) => {
  try {
    const {
      LeadID,
      name,
      email,
      position,
      company,
    } = req.body;
    if (
      !name ||
      !email ||
      !position ||
      !company
    ) {
     throw new ApiError(400, "All fields are required");
    }

    if (!mongoose.isValidObjectId(LeadID)) {
      throw new ApiError(400, "Invalid Lead ID");
    }

    const lead = await Leads.findById(LeadID);

    if (!lead) {
      throw new ApiError(404, "Lead is not found");
    }

    const updatedLead = await Leads.findByIdAndUpdate(
      LeadID,
      {
        name,
        email,
        position,
        company,
      },
      {
        returnDocument: "after",
      }
    );

    return res
      .status(205)
      .json(
        new Apiresponse(205, updatedLead, "Lead updated successfully"),
      );
  } catch (error) {
    const status = error.statusCode || 500;
    return res.status(status).json(new Apiresponse(status, null, error.message
      || "Something went wrond when updating a lead"
    ));
  }
});

// ===================== Delete Product =====================
const RemoveLeads = asyncHandler(async (req, res) => {
      const { LeadID } = req.params;
    try {  
    if (!mongoose.isValidObjectId(LeadID)) {
        throw new ApiError(400, "Invalid Lead ID");
    }

    const lead = await Leads.findById(LeadID);

    if (!lead) {
      throw new ApiError(404, "Lead is not found");
    }

    await Leads.findByIdAndDelete(LeadID);

    return res
      .status(205)
      .json(new Apiresponse(205, null, "Lead deleted successfully"));
  } catch (error) {
    const status = error.statusCode || 500;
    return res.status(status).json(new Apiresponse(status, null, error.message|| " something went wrong when deleting a lead"));
  }
});

export {
  listOfleads,
  SingleLead,
  UpdateLeads,
  RemoveLeads,
  LeadsAdd,
};

