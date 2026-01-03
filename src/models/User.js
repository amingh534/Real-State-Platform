import { Schema, model, models } from "mongoose";
// const options = { year: "numeric", month: "long", day: "numeric" };
const userSchema = new Schema({
  email: {
    type: String,
    required: true,
  },
  password: {
    type: String,
    required: true,
  },
  firstName: {
    type: String,
  },
  lastName: {
    type: String,
  },
  createdAt: {
    type: Date,
    default: () => Date.now(),
    immutable: true,
  },
});
// new Date().toLocaleDateString("fa-IR", options),
const User = models.User || model("User", userSchema);
export default User;
