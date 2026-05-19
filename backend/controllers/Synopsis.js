import express from "express";
import Synopsis from "../models/Synopsis.js";

const router = express.Router();

// POST: /api/synopsis
export const synopsis = async (req, res) => {
  const { userId, messages } = req.body;
  console.log(req.body);

  if (!userId || messages.length == 0) {
    return res.status(400).json({ success: false, message: "Missing fields" });
  }

  try {
    const newSynopsis = new Synopsis({ userId,messages });
    await newSynopsis.save();
    res.status(201).json({ success: true, data: newSynopsis });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
}


export const getSynopses = async (req, res) => {
  try {
   // console.log(req);
    const  userId  = req.params.userId;
    console.log(userId);
    if (!userId) return res.status(400).json({ success: false, message: "User ID missing" });

    const history = await Synopsis.find({ userId });
    res.json({ success: true, data: history });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

