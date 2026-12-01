export const uploadVideo = (req, res) => {
    if (!req.file) {
        return res.status(400).json({
            success: false,
            message: "No video uploaded"
        });
    }

    res.status(200).json({
        success: true,
        message: "Video uploaded successfully",
        file: req.file.filename
    });
};