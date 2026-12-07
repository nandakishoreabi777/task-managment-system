import mongoose from "mongoose";
import dotenv from "dotenv";
import Task from "./models/Task.js";

dotenv.config();

const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/task_management_system";

const daysAgo = (n) => new Date(Date.now() - n * 24 * 60 * 60 * 1000);

const sampleTasks = [
  { title: "Prepare internship report", description: "Compile weekly progress into the final report.", status: "In Progress", createdAt: daysAgo(6) },
  { title: "Complete project documentation", description: "Write README and API docs.", status: "Pending", createdAt: daysAgo(5) },
  { title: "Review frontend components", description: "Check TaskCard and TaskForm for consistency.", status: "Completed", createdAt: daysAgo(5) },
  { title: "Test REST API endpoints", description: "Verify all CRUD routes with Postman.", status: "In Progress", createdAt: daysAgo(4) },
  { title: "Design dashboard layout", description: "Finalize summary cards and distribution chart.", status: "Completed", createdAt: daysAgo(3) },
  { title: "Update database schema", description: "Add validation for task status enum.", status: "Completed", createdAt: daysAgo(3) },
  { title: "Complete project presentation", description: "Prepare slides for internship demo.", status: "Pending", createdAt: daysAgo(2) },
  { title: "Review final project", description: "Walk through all screens before submission.", status: "Pending", createdAt: daysAgo(1) },
];

async function seed() {
  await mongoose.connect(MONGO_URI);
  console.log("Connected to MongoDB. Seeding sample tasks...");
  await Task.deleteMany({});
  await Task.insertMany(sampleTasks);
  console.log(`Inserted ${sampleTasks.length} sample tasks.`);
  await mongoose.disconnect();
  process.exit(0);
}

seed().catch((err) => {
  console.error("Seeding failed:", err.message);
  process.exit(1);
});
