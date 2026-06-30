import mongoose  from "mongoose";
import bcrypt from"bcryptjs";

const adminSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    phone: {
      type: String,
      required: true,
    },
    password: {
      type: String,
      required: true,
      minlength: 6,
    },
    role: {
      type: String,
      enum: ["admin", "super_admin"],
      default: "admin",
    },
    
    department: {
      type: String,
      default: "General",
    },
    profileImage: {
      type: String,
      default: "",
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    permissions: {
      manageUsers: { type: Boolean, default: true },
      manageBills: { type: Boolean, default: true },
      manageIssues: { type: Boolean, default: true },
      manageForum: { type: Boolean, default: true },
      viewReports: { type: Boolean, default: true },
      systemSettings: { type: Boolean, default: false },
    },
  },
  {
    timestamps: true,
  },
)

adminSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next()
  this.password = await bcrypt.hash(this.password, 12)
  next()
})

adminSchema.methods.comparePassword = async function (candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password)
}

export default mongoose.model("Admin", adminSchema)
