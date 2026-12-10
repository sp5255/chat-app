import mongoose, { connect } from "mongoose";

const makeDBConnection = async () => {
  mongoose.connection.on("error", () => {
    console.log("some error occurred in connecting with mongodb");
  });

  mongoose.connection.on("disconnected", () => {
    console.warn("MongoDB disconnected");
  });

  return await connect(process.env.DB_URL!);
};

export default makeDBConnection;
