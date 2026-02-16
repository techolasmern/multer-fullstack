const multer = require('multer');

const storage = multer.diskStorage({
    destination: (_req, _file, callback) => {
        callback(null, 'uploads/');
    },
    filename: (_req, file, callback) => {
        const uid = crypto.randomUUID();
        const ext = file.originalname.split(".").pop();
        callback(null, uid + "." + ext);
    }
})

const upload = multer({ storage });

module.exports = upload;