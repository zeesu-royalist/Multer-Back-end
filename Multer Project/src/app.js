const express = require('express');
const app = express();

const upload = require('../config/multer')
app.set("view engine", "ejs")

app.get('/', (req, res) => { 
    res.render("imgUpload");
})
app.post('/upload', upload.single("image"), (req, res) => {
    console.log(req.file);
    res.send("File uploaded successfully...")
})

module.exports = app;