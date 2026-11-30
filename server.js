const express = require("express");
const path = require("path");


const authRoutes = require("./routers/auth.route.js");
const route = require("./routers/product.route.js");


const app = express();
app.use(express.json());


app.use("/api", route);
app.use("/api/auth", authRoutes);
// 404 not found handler
app.use((req, res) => {
    const filePath = path.join(__dirname, "public", "404.html");
    res.status(404).sendFile(filePath);
});

// 500 internal server error handler
app.use(( err,req, res ,next) => {
    const filePath = path.join(__dirname, "public", "500.html");
    res.status(500).sendFile(filePath);
});

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
}); 