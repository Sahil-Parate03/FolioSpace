
require('dotenv').config();

const express = require('express');
const cors = require('cors');
const supabase = require('./supabase');

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// Home route
app.get('/', (req, res) => {
  res.send('FolioSpace Backend is Running!');
});

// API test
app.get('/api/test', (req, res) => {
  res.json({
    success: true,
    message: 'FolioSpace API is working!'
  });
});

// Actual Supabase database test
app.get('/api/supabase-test', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('connection_test')
      .select('*')
      .limit(1);

    if (error) {
      return res.status(500).json({
        success: false,
        message: error.message
      });
    }

    res.json({
      success: true,
      message: 'Supabase database connection successful!',
      data: data
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log('Supabase client initialized:', !!supabase);
});
