const express = require('express');
const cors = require('cors');
require('dotenv').config();

const connectDB = require('./config/db');
const issueRoutes = require('./routes/issueRoutes');

const app = express();

app.use(cors());
app.use(express.json());
app.use('/api/issues', issueRoutes);

app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'FixFlow Backend API is running!'
  });
});

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log(`FixFlow server running on port ${PORT}`);
    });
  } catch (error) {
    console.error('Server startup failed:', error.message);
    process.exit(1);
  }
};

startServer();