import { mongoose } from 'mongoose';
import Topic from "../schema/questionSchema.js";
import topicsArray from './jsonToFile.js';


mongoose.connect('mongodb://127.0.0.1:27017/quizBackend', {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(async () => {
  await Topic.insertMany(topicsArray);
  console.log('Inserted topics!');
  await mongoose.disconnect();
})
.catch(err => {
  console.error('Error:', err);
  mongoose.disconnect();
});
