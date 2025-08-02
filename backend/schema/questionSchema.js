import {mongoose} from "mongoose";

const questionSchema = new mongoose.Schema({
  qs: { type: String, required: true },
  options: [String],
  ans: String,
  reasons: String
});

const topicSchema = new mongoose.Schema({
  topicName: { type: String, required: true },
  statement: { type: String, required: true },
  questions: [questionSchema]
});


const topicForExport = mongoose.model('Topic', topicSchema);
export default topicForExport;
