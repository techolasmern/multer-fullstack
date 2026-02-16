const express = require('express');
const morgan = require('morgan');
const cors = require('cors');
const uploadRoute = require('./routes/upload.route');

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/file", express.static("uploads")); // serve static files from uploads folder (view image in browser)
app.use(morgan("dev"));
app.use(cors());

app.use("/api/upload", uploadRoute);

app.listen(3000, () => {
    console.log(`🌐 Server (PORT): 3000`);
});