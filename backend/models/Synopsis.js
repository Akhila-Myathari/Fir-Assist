import mongoose from "mongoose";

const synopsisSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: "User",
  },
  messages: [
    {
      id: { type: String, required: true },       // your custom id
      content: { type: String, required: true },  // message text
      type: { type: String, required: true },     // user/bot/system etc
    },
  ],
  createdAt: {
    type: Date,
    default: Date.now,
  },
});


const Synopsis = mongoose.model("Synopsis", synopsisSchema);
export default Synopsis;