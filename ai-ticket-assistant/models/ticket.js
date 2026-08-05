import mongoose from "mongoose";

const ticketSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    status: {
      type: String,
      enum: ["TODO", "IN_PROGRESS", "COMPLETED"],
      default: "TODO",
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    assignedTo: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },
    priority: {
      type: String,
      default: null,
    },
    deadline: {
      type: Date,
    },
    helpfulNotes: {
      type: String,
    },
    relatedSkills: {
      type: [String],
      default: [],
    },
  },
  { timestamps: true }
);

export default mongoose.model("Ticket", ticketSchema);
