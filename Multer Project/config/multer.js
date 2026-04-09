const multer = require('multer');  // for uploading file.
const crypto = require('crypto');  // for creating random name.
const path = require('path');

const storage = multer.diskStorage({  // two type of storage in multer 1.meroryStorage => for dataBase. 2.DiskStorage => for Server.

    // Setting file folder from here
    destination: function (req, file, cb) {
        cb(null, './public/images/uploads')
    },
    
    // Setting file name from here
    filename: function (req, file, cb) {    
        crypto.randomBytes(12, function (err, name) {
            const fn = name.toString("hex") + path.extname(file.originalname); // .jpeg
            cb(null, fn);  // null means no error.
        })
    }
})

const upload = multer({ storage: storage })
module.exports = upload;