const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config();
const equip = require('./models/Equipment');
const app = express();
app.use(express.json());

const port =3000;


app.post('/api/equipment', async (req, res) => {
  try{
    await equip(req.body).save();
    res.send("Equipment added successfully");

  }
      catch (error) {
        res.status(500).send("Error adding equipment");
    }

});
app.get('/api/equipment',async(req,res)=>
{try{
  const data = await equip.find();
  res.send(data);
}
catch(error){
  res.status(500).send("error fetching equipment")
}});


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