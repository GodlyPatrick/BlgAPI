import mongoose from "mongoose";

mongoose.Schema.Types.String.set("trim", true);

const userSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  email:    { type: String, required: true, unique: true, lowercase: true },
  password: { type: String, required: true },
  role:     { type: String, enum: ["user","seller","admin","superAdmin"], default: "user" },
  isBanned: { type: Boolean, default: false },
  profilePic: { type: String, default: null },
  profile: {
    firstName: String,
    lastName: String,
    phone: String,
    address: {
      street: String,
      city: String,
      state: String,
      postalCode: String,
      country: String
    }
  }
}, { timestamps: true });

const User = mongoose.model("User", userSchema);
export default User;
