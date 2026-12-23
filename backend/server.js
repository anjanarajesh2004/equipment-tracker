const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config();
const app = express();
const port =3000;
app.get('/', (req, res) => {
  res.send('Hello World!');
});
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('MongoDB connected successfully');

    app.listen(port, () => {
      console.log(`Server running on port ${port}`);
    });
  })
  .catch((error) => {
    console.log('MongoDB connection failed:', error.message);
  });