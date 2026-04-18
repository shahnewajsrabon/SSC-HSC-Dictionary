const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/vocab_master';

app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect(MONGO_URI)
  .then(() => console.log('[Datastream] Matrix Link Established (MongoDB connected)'))
  .catch((err) => console.error('[Fatal Error] Matrix Connection Failed:', err));

// Models
const wordSchema = new mongoose.Schema({
  word: { type: String, required: true },
  definition: { type: String },
  category: { type: String, required: true, enum: ['SSC', 'HSC'] },
  subject: { type: String, required: true },
  chapter: { type: String, required: true },
  synonyms: { type: String },
  antonyms: { type: String },
  contextual_sentence: { type: String },
  difficulty: { type: String, enum: ['Easy', 'Medium', 'Hard'], default: 'Medium' },
});

const Word = mongoose.model('Word', wordSchema);

// Routes
app.get('/api/words/:category', async (req, res) => {
  try {
    const words = await Word.find({ category: req.params.category.toUpperCase() });
    res.json(words);
  } catch (err) {
    res.status(500).json({ error: 'Sector data retrieval failed' });
  }
});

app.get('/health', (req, res) => res.json({ status: 'Operational', timestamp: new Date() }));

app.listen(PORT, () => {
  console.log(`[Uplink] Listening on port ${PORT}`);
});
