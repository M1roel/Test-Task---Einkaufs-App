import { Request, Response } from 'express';
import ShoppingItem from '../models/shoppingItem.model';

export const getAllItems = async (req: Request, res: Response): Promise<void> => {
  try {
    const items = await ShoppingItem.find().sort({ createdAt: -1 });
    res.json(items);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

export const createItem = async (req: Request, res: Response): Promise<void> => {
  try {
    const item = await ShoppingItem.create({ name: req.body.name, bought: false });
    res.status(201).json(item);
  } catch (error) {
    res.status(400).json({ message: (error as Error).message });
  }
};

export const updateItem = async (req: Request, res: Response): Promise<void> => {
  try {
    const item = await ShoppingItem.findByIdAndUpdate(
      req.params.id,
      { bought: req.body.bought },
      { new: true, runValidators: true }
    );
    if (!item) {
      res.status(404).json({ message: 'Item not found' });
      return;
    }
    res.json(item);
  } catch (error) {
    res.status(400).json({ message: (error as Error).message });
  }
};

export const deleteItem = async (req: Request, res: Response): Promise<void> => {
  try {
    const item = await ShoppingItem.findByIdAndDelete(req.params.id);
    if (!item) {
      res.status(404).json({ message: 'Item not found' });
      return;
    }
    res.json({ message: 'Item deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};