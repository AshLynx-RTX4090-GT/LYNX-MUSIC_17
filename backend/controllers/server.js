const express = require('express');
const bodyParser = require('body-parser');
const musicController = require('./musicController'); // your file

const app = express();
app.use(bodyParser.json());

// Routes
app.get('/metadata', musicController.getAllMetadata);
app.get('/metadata/:id', musicController.getMetadataById);
app.post('/metadata', musicController.uploadMetadata);
app.put('/metadata/:id', musicController.updateMetadata);
app.delete('/metadata/:id', musicController.deleteMetadata);

// Start server
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});