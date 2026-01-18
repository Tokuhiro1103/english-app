import mongoose, { Schema, type InferSchemaType } from "mongoose";

const UserSchema = new mongoose.Schema({
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    username: { type: String, required: true, lowercase: true, trim: true },
    passwordHash: { type: String, required: true },
}, { timestamps: true }
);

export type UserDoc = InferSchemaType<typeof UserSchema>;
export const User = mongoose.model("User", UserSchema);