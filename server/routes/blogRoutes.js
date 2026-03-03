const { getAllblog, addBlog, updateBlog, deleteBlog } = require('../controller/blogController')
const { upload } = require('../utils/upload')

const router = require('express').Router()

router

    .get("/", getAllblog)
    .post("/add-blog", upload, addBlog)
    .put("/update-blog/:blogId", upload, updateBlog)
    .delete("/delete-blog/:blogId", deleteBlog)

module.exports = router