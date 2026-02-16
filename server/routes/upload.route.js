const { Router } = require("express");
const upload = require("../middlewares/upload");
const { uploadFile } = require("../controllers/upload.controller");

const uploadRoute = Router();

uploadRoute.post("/", upload.single("file"), uploadFile);

module.exports = uploadRoute;