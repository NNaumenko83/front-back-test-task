const app = require("./app")
const mongoose = require("mongoose")
const { DB_HOST, PORT=3000 } = process.env
console.log('DB_HOST:', DB_HOST)


mongoose.connect(DB_HOST).then(() => {
    console.log("Connected to MongoDB");
    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    });
}).catch((error) => {
    console.error("MongoDB connection error:", error.message);
    process.exit(1);
});