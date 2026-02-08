import app from "./server.js";
import dotenv from "dotenv";
import sequelize from "./config/database.js"; // Import the sequelize instance

dotenv.config();

const PORT = process.env.PORT || 3000;

// Database synchronization and connection test
sequelize
  .sync({ force: false }) // `force: true` will drop existing tables
  .then(() => {
    console.log("Database synchronized successfully.");
    return sequelize.authenticate(); // Test the connection
  })
  .then(() => {
    console.log("Database connection has been established successfully.");
    app.listen(PORT, () => {
      console.log(`Server is running on port http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.error("Unable to connect to the database or synchronize:", error);
    process.exit(1); // Exit if database connection fails
  });
