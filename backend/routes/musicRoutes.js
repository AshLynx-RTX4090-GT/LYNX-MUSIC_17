const express = require('express');
const router = express.Router();
const musicController = require('../controllers/musicController');

// Music metadata routes
router.get('/metadata', musicController.getAllMetadata);
router.get('/metadata/:id', musicController.getMetadataById);
router.post('/upload', musicController.uploadMetadata);
router.put('/metadata/:id', musicController.updateMetadata);
router.delete('/metadata/:id', musicController.deleteMetadata);

module.exports = router;
