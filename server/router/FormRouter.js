const express = require('express');
const router = express.Router();

const formController = require('../controllers/FormController');    

router.post('/form', formController.postForm);
router.get('/posts', formController.getForm);
router.delete('/posts/:id', formController.postDelete);
module.exports = router;