import { Router } from "express";
import mongoose from "mongoose";
import Item from "../models/Item.js";

const router = Router();

// GET /api/items - return newest items first
router.get("/", async (_req, res, next) => {
  try {
    const items = await Item.find().sort({ createdAt: -1 });
    res.json(items);
  } catch (error) { next(error); }
});

// POST /api/items - create a shopping item
router.post("/", async (req, res, next) => {
  try {
    const name = typeof req.body.name === "string" ? req.body.name.trim() : "";
    if (!name) return res.status(400).json({ message: "Item name is required." });
    if (name.length > 100) return res.status(400).json({ message: "Item name must be 100 characters or fewer." });
    const item = await Item.create({ name });
    res.status(201).json(item);
  } catch (error) { next(error); }
});

// PATCH /api/items/:id - toggle purchased state
router.patch("/:id", async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "Invalid item ID." });
    }
    const item = await Item.findById(req.params.id);
    if (!item) return res.status(404).json({ message: "Item not found." });
    item.purchased = !item.purchased;
    await item.save();
    res.json(item);
  } catch (error) { next(error); }
});

// DELETE /api/items/:id - remove an item
router.delete("/:id", async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "Invalid item ID." });
    }
    const item = await Item.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).json({ message: "Item not found." });
    res.json({ message: "Item deleted.", id: item.id });
  } catch (error) { next(error); }
});

export default router;