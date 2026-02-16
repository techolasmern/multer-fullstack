
const uploadFile = async (request, response) => {
    try {
        const file = request.file; // multer file object
        if (!file) {
            return response.status(400).send({
                message: "File is required",
                ok: false
            })
        }
        // You can access file name from file object
        // const file_name = file.filename;
        // store file name in db
        // to view image in browser
        // use http://localhost:3000/file/{file_name_from_db}
        return response.status(201).send({
            message: "File uploaded successfully",
            ok: true, file
        })
    } catch (e) {
        return response.status(500).send({
            message: "Internal server error"
        })
    }
}

module.exports  = {
    uploadFile
}