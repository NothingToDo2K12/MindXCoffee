require("dotenv").config();
console.log(Boolean(process.env.CLOUDINARY_API_SECRET));
const express = require('express');
const upload = require("./middleware/multer"); 
const cloudinary = require("./utils/cloudinary");
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.send("Send post request to /upload to upload an image");
});

app.post('/upload', upload.single('image'), async (req, res) => {
    cloudinary.uploader.upload(req.file.path, (error, result) => {
        if (error) {
            console.log(error);
            return res.status(500).json({ success: false, message: "Image upload failed", error: error });
        }
        res.status(200).json({ success: true, message: "Image uploaded successfully", data: result});
    });
});

const PORT = process.env.PORT || 3003;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});