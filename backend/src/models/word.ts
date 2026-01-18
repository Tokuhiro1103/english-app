import mongoose, { Schema, type InferSchemaType, Types } from "mongoose";

const CEFR_LEVELS = ["A1", "A2", "B1", "B2", "C1", "C2"] as const;

const WordSchema = new mongoose.Schema({
    userId: { type: Types.ObjectId,ref: "User", required: true, index: true },
    word: { type: String, required: true, trim: true },
    meaning: { type: String, required: true, trim: true },
    example: { type: String, trim: true },
    cefrLevel: { type: String, enum: CEFR_LEVELS },
}, { timestamps: true });

WordSchema.index({ userId: 1, createdAt: -1, _id: -1 });

export type WordDoc = InferSchemaType<typeof WordSchema> & { userId: Types.ObjectId };
export const Word = mongoose.model("Word", WordSchema);