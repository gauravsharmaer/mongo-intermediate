const express = require("express");
const dotenv = require("dotenv");
const productRoutes = require("./src/routes/product.routes.js");
const bookRoutes = require("./src/routes/book.routes.js");
const connectDB = require("./src/db/dbConnect.js");
dotenv.config();

const app = express();

app.use(express.json());
app.use("/api/products", productRoutes);
app.use("/api/books", bookRoutes);

app.get("/", (req, res) => {
  res.status(200).json({
    message: "hello",
  });
});
const port = process.env.PORT || 3030;

connectDB()
  .then(() => {
    app.listen(port, () => {
      console.log(`sun rha hu ${port} pr`);
    });
  })
  .catch((err) => {
    console.error("err connecting db", err);
    process.exit(1);
  });
