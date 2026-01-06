import mongoose, { Schema, Types, InferSchemaType, model } from "mongoose";

// 🔹 Define Schema
const enrollmentSchema = new Schema(
  {
    student: { type: Schema.Types.ObjectId, ref: "User", required: true },
    course: { type: Schema.Types.ObjectId, ref: "Course", required: true },
    enrollmentAt: { type: Date, default: Date.now },
    status: {
      type: String,
      enum: ["active", "completed", "dropped"],
      default: "active",
    },
    paymentStatus: {
      type: String,
      enum: ["unpaid", "paid", "refunded"],
      default: "unpaid",
    },
    paymentMethod: {
      type: String,
      enum: ["card", "paypal", "stripe"],
    },
    transactionId: { type: String },
    amount: { type: Number },
  },
  { timestamps: true }
);

// 🔹 Infer Type from Schema & Add _id
export type IEnrollment = InferSchemaType<typeof enrollmentSchema> & {
  _id: Types.ObjectId;
};

// 🔹 Create Model
const EnrollmentModel = model<IEnrollment>("Enrollment", enrollmentSchema);
export default EnrollmentModel;
