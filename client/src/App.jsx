import axios from "axios";
import { useState } from "react";
import toast from "react-hot-toast";

export const App = () => {

    const [selectedFile, setSelectedFile] = useState(null);

    const handleFileSelected = (event) => {
        setSelectedFile(event.target.files[0]);
    }

    const handleFileUpload = async () => {
        if (!selectedFile) {
            return toast.error("Please select a file");
        }
        const formData = new FormData();
        formData.append("file", selectedFile);
        try {
            const response = await axios.post("http://localhost:3000/api/upload", formData, {
                headers: {
                    "Content-Type": "multipart/form-data"
                }
            });
            if (!response.data.ok) {
                return toast.error("Error uploading file");
            }
            return toast.success("File uploaded successfully");
        } catch (e) {
            console.log(e);
            
            return toast.error("Error uploading file");
        }
    }

    return <div style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        width: "100vw"
    }}>
        {
            selectedFile && <img style={{
                height: "100px",
                width: "100px",
                borderRadius: "100px"
            }} src={URL.createObjectURL(selectedFile)} alt="Preview" />
        }
        <input type="file" placeholder="Upload File" onChange={handleFileSelected} style={{
            marginTop: "30px"
        }} />
        
        {
            selectedFile && <button style={{
                backgroundColor: "#efa449ff",
                borderRadius: "12px",
                marginTop: "30px"
            }} onClick={handleFileUpload}>Update File</button>
        }
    </div>
};