const asyncHandler = require("express-async-handler")
const Blog = require("../model/Blog")
const { upload } = require("../utils/upload")
const fs = require("fs/promises")
const path = require("path")

exports.getAllblog = asyncHandler(async (req, res) => {
    const result = await Blog.find()
    console.log(result, "result");

    res.status(200).json({ message: "blog Fetch success", result })
})
// exports.addBlog = asyncHandler(async (req, res) => {
//     upload(req, res, async err => {
//         if (err) {
//             res.status(400).json({ message: "unable to upload iamge" })
//         }

//         console.log(req.file.filename);
//         await Blog.create({ ...req.body, hero: req.file.filename })
//         res.status(201).json({ message: "blog create success" })
//     })
// })
// exports.updateBlog = asyncHandler(async (req, res) => {
//     upload(req, res, async err => {
//         if (err) {
//             res.status(400).json({ message: "unable to upload iamge" })
//         }
//         const { blogId } = req.params
//         console.log(blogId);
//         if (req.body.remove) {
//             fs.unlink(path.join(__dirname, "..", "uploads", req.body.remove))
//             console.log(req.file.filename, "req.file.filename");

//             await Blog.findByIdAndUpdate(blogId, { ...req.body, hero: req.file.filename })
//             res.json({ message: "iamge upaete success" })
//         } else {
//             await Blog.findByIdAndUpdate(blogId, req.body)
//             res.json({ message: "blog Update success" })
//         }
//     })
// })
exports.addBlog = asyncHandler(async (req, res) => {
    if (!req.file) {
        return res.status(400).json({ message: "Image required" });
    }

    const blog = await Blog.create({
        ...req.body,
        hero: req.file.filename,
    });

    res.status(201).json({
        message: "Blog created successfully",
        result: blog,
    });
});

exports.updateBlog = asyncHandler(async (req, res) => {
    const { blogId } = req.params;

    const existingBlog = await Blog.findById(blogId);
    if (!existingBlog) {
        return res.status(404).json({ message: "Blog not found" });
    }

    let updateData = {
        title: req.body.title,
        task: req.body.task,
        desc: req.body.desc,
    };

    if (req.file) {

        // ✅ Safe Delete Old Image
        if (existingBlog.hero) {
            const filePath = path.join(__dirname, "..", "uploads", existingBlog.hero);

            try {
                await fs.access(filePath);   // check if exists
                await fs.unlink(filePath);   // delete
                console.log("Old image deleted");
            } catch (err) {
                if (err.code !== "ENOENT") {
                    throw err;   // only throw if real error
                }
                console.log("Old image not found, skipping...");
            }
        }

        updateData.hero = req.file.filename;
    }

    const updated = await Blog.findByIdAndUpdate(
        blogId,
        updateData,
        { new: true }
    );

    res.status(200).json({
        message: "Blog updated successfully",
        result: updated,
    });
});

exports.deleteBlog = asyncHandler(async (req, res) => {
    const { blogId } = req.params
    const result = await Blog.findById(blogId)
    fs.unlink(path.join(__dirname, "..", "uploads", result.hero))
    await Blog.findByIdAndDelete(blogId)
    res.status(200).json({ message: "blog Fetch success" })
})