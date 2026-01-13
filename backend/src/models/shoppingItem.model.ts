import mongoose, { Schema, Document, Types } from "mongoose";

export interface IShoppingItem extends Document {
    _id: Types.ObjectId;
	name: string;
	bought: boolean;
	createdAt: Date;
}

const shoppingItemSchema = new Schema<IShoppingItem>({
    name: { type: String, required: true, trim: true },
    bought: { type: Boolean, default: false },
    createdAt: { type: Date, default: Date.now }
});

export default mongoose.model<IShoppingItem>("ShoppingItem", shoppingItemSchema);