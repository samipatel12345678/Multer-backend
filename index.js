  require('dotenv').config();
const express =require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.json({ message: 'File API is running' });

});
// List files
app.get('/files', (req, res) => {
  fs.readdir('uploads', (err, files) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ files });
  });
});

// Delete file
app.delete('/files/:name', (req, res) => {
  const filePath = path.join(__dirname, 'uploads', req.params.name);
  fs.unlink(filePath, (err) => {
    if (err) return res.status(500).json({ error: 'File not found' });
    res.json({ message: 'File deleted successfully' });
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
