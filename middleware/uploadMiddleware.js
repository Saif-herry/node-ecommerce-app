// middleware/uploadMiddleware.js

const multer = require("multer");
const multerS3 = require("multer-s3");
const s3 = require("../config/S3.js");

// file filter (keep your logic)
const fileFilter = (req, file, cb) => {
  if (file.mimetype.startsWith("image")) {
    cb(null, true);
  } else {
    cb(new Error("Not an image file"), false);
  }
};

const upload = multer({
  storage: multerS3({
    s3: s3,
    bucket: process.env.AWS_BUCKET_NAME,
    contentType: multerS3.AUTO_CONTENT_TYPE,

    key: (req, file, cb) => {
      const ext = file.originalname.split(".").pop();
      const fileName = `products/${Date.now()}.${ext}`;
      cb(null, fileName);
    },
  }),
  fileFilter,
});

module.exports = upload;
