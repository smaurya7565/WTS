import mongoose from "mongoose";

import dotenv from 'dotenv';
dotenv.config();

// Export a function that connects to the database
async function connectToDatabase() {
  try {
    const dbUri = process.env.MONGODB_URI || "mongodb://localhost:27017/WTS";
    await mongoose.connect(dbUri, {
    //   useNewUrlParser: true,
    //   useUnifiedTopology: true,
    //   useCreateIndex: true,
    //   useFindAndModify: false,
    });
    console.log("DB Connection OK");
  } catch (err) {
    console.error(err);
  }
}

// Export the Mongoose instance
export {
  mongoose,
  connectToDatabase,
};
