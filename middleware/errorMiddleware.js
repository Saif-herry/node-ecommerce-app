const errorHandler = (err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    return res.status(400).json({
      message: "Invalid JSON body. Use valid JSON syntax or multipart/form-data for image uploads.",
    });
  }

  res.status(res.statusCode != 200 ? res.statusCode : 500).json({
    message: err.message,
  });
};

module.exports = errorHandler;
