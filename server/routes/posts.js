const express = require('express')
const upload = require('../controllers/upload')

const { 
    getPosts, 
    createPost, 
    updatePost,
    deletePost
} = require('../controllers/posts')

const router = express.Router()

router.get('/', getPosts)
router.post('/', upload.single('image'), createPost)
router.patch('/:id', upload.single('image'), updatePost)
router.delete('/:id', deletePost)

module.exports = router