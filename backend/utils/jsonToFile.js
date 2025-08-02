import fs from "fs";
const rawData = JSON.parse(fs.readFileSync('data/data.json', 'utf-8'));

const topicsArray = Object.entries(rawData).map(([topicName, value]) => ({
  topicName,
  statement: value.statement,
  questions: value.questions
}));

export default topicsArray;
