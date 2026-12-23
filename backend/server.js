const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
require('dotenv').config();
const equip = require('./models/Equipment');
const app = express();
app.use(express.json());
app.use(cors());

const port =3000;


app.post('/api/equipment', async (req, res) => {
  try{
    const savedEquipment=await equip(req.body).save();
    res.status(201).json(savedEquipment);
  }
      catch (error) {
        res.status(500).send("Error adding equipment");
    }

});
app.get('/api/equipment',async(req,res)=>
{try{const data = await equip.find();
  res.send(data);
}
catch(error){res.status(500).send("error fetching equipment")
}});
app.put('/api/equipment/:id', async (req, res) => {
    try {const updatedEquipment=await equip.findByIdAndUpdate(req.params.id, req.body,{ new: true, runValidators: true });
        
        if (!updatedEquipment) {
    return res.status(404).send("Equipment not found");
}
res.json(updatedEquipment);
    
      }
    catch (error) {res.status(500).send("Error updating equipment");
    }
    
});
app.delete('/api/equipment/:id', async (req, res) => {
    try {
        const savedEquipment=await equip.findByIdAndDelete(req.params.id);
         if (!savedEquipment) {
    return res.status(404).send("Equipment not found");}
        res.send("Equipment deleted successfully");}
    catch (error) {
        res.status(500).send("Error deleting equipment");
    }
});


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