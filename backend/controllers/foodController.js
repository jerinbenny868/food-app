// 

import foodModel from "../models/foodModel.js";
import fs from 'fs';

// Add food item
const addFood = async (req, res) => {
    // Check if a file was uploaded
    if (!req.file) {
        return res.status(400).json({ success: false, message: "No image file uploaded" });
    }

    // Ensure the required fields are present in the request body
    const { name, description, price, category } = req.body;
    if (!name || !description || !price || !category) {
        return res.status(400).json({ success: false, message: "All fields are required (name, description, price, category)" });
    }

    // Extract filename from the uploaded file
    const image_filename = req.file.filename;
    console.log(req.body);

    // Create a new food item
    const food = new foodModel({
        name,
        description,
        price,
        category,
        image: image_filename // Save the filename to the database
    });

    try {
        // Save the food item to the database
        await food.save();
        return res.json({ success: true, message: "Food item added successfully", food });
    } catch (error) {
        console.error('Error saving food item:', error);
        return res.status(500).json({ success: false, message: "Server error. Could not add food item." });
    }
}

export { addFood };
