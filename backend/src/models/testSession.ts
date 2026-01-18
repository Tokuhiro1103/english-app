import mongoose, { Schema, type InferSchemaType, Types } from "mongoose";

const TestQuestionSchema = new mongoose.Schema({
    wordId: { type: Schema.Types.ObjectId, ref: "Word", required: true },
    prompt: { type: String, required: true }, //word
    choices: { type: [String], required: true }, //meaning
    correctMeaning: { type: String, required: true },
}, { _id: false });

const TestSessionSchema = new mongoose.Schema({
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    mode: { type: String, enum: ["multiple-choice"], required: true },
    questions: { type: [TestQuestionSchema], required: true },
    expiresAt: { type: Date, required: true, index: true },
}, { timestamps: true, collection: "testSessions" });

TestSessionSchema.index({expiresAt: 1}, {expireAfterSeconds: 0});

export type TestSessionDoc = InferSchemaType<typeof TestSessionSchema> & { userId: Types.ObjectId };
export const TestSession = mongoose.model("TestSession", TestSessionSchema);