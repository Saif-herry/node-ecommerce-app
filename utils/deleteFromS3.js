// utils/deleteFromS3.js
const { DeleteObjectCommand } = require("@aws-sdk/client-s3");
const s3 = require("../config/S3.js");

const deleteFromS3 = async (imageUrl) => {
  try {
    // extract key from URL
    const key = imageUrl.split(".com/")[1];

    if (!key) return;

    await s3.send(
      new DeleteObjectCommand({
        Bucket: process.env.AWS_BUCKET_NAME,
        Key: key,
      }),
    );
  } catch (err) {
    console.log("S3 delete error:", err.message);
  }
};

module.exports = deleteFromS3;
