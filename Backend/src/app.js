const express = require("express");
const cookieParser = require("cookie-parser");
const helmet = require("helmet");
const cors = require("cors");
const userRoutes = require("./routes/user");
const authRoutes = require("./routes/auth");
const seller = require("./routes/seller");
const errorHandler = require("./middlewares/ErrorHandler");
const logger = require("./middlewares/Logger");

const app = express();

app.use(helmet());

app.use(cors({
    origin: process.env.FRONTEND_URL || false,
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"]
}));

app.use(express.json({ limit: "10kb" }));
app.use(cookieParser());
app.use(logger);

app.get("/", (req, res) => {
    res.json({ status: "ok" });
});

app.use("/users", userRoutes);
app.use("/auth", authRoutes);
app.use("/seller", seller);
app.use("/products", require("./routes/products"));
app.use("/categories", require("./routes/categories"));
app.use("/cart", require("./routes/cart"));
app.use("/orders", require("./routes/orders"));
app.use("/api/payments", require("./routes/payments"));
app.use("/api", require("./routes/reviews"));
app.use("/api/wishlist", require("./routes/wishlist"));
app.use("/addresses", require("./routes/address"));
app.use("/brands", require("./routes/brands"));
app.use((req, res) => {
    res.status(404).json({ message: "Route not found" });
});

app.use(errorHandler);

module.exports = app;
