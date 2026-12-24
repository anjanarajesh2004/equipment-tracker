const express = require('express');
const authRoutes = require('./routes/authRoutes');
const authMiddleware = require('./middleware/authMiddleware');
const cors = require('cors');
const { createServer} = require('http');
const {Server}=require('socket.io');
const mongoose = require('mongoose');
require('dotenv').config();
const equip = require('./models/Equipment');
const app = express();
const server = createServer(app);
const io =new Server(server,{
  cors:{
    origin: 'http://localhost:5173',
    methods: ['GET', 'POST', 'PUT', 'DELETE']
  }
});
io.on('connection',(socket)=>{
  console.log('user connected ');
  socket.on('disconnect',()=>{
console.log('A user disconnected');});
});
app.use(express.json());
app.use(cors());
app.use('/api', authRoutes);

const port =3000;

app.post('/api/equipment',authMiddleware,async (req, res) => {
  try{
    const savedEquipment=await equip(req.body).save();
    io.emit('equipmentChanged');
        res.status(201).json(savedEquipment);
  }
      catch (error) {
        res.status(500).send("Error adding equipment");
    }

});

app.get('/api/equipment',authMiddleware,async(req,res)=>
{try{const data = await equip.find();
  res.send(data);
}
catch(error){res.status(500).send("error fetching equipment")
}});
app.put('/api/equipment/:id',authMiddleware,async (req, res) => {
    try {const updatedEquipment=await equip.findByIdAndUpdate(req.params.id, req.body,{ new: true, runValidators: true });
        
        if (!updatedEquipment) {
    return res.status(404).send("Equipment not found");  

}
io.emit('equipmentChanged');
res.json(updatedEquipment);
    
      }
    catch (error) {res.status(500).send("Error updating equipment");
    }
    
});
app.delete('/api/equipment/:id',authMiddleware,async (req, res) => {
    try {
        const savedEquipment=await equip.findByIdAndDelete(req.params.id);
         if (!savedEquipment) {
    return res.status(404).send("Equipment not found");}
    io.emit('equipmentChanged');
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

    server.listen(port,'0.0.0.0', () => {
      console.log(`Server running on port ${port}`);
    });
  })
  .catch((error) => {
    console.log('MongoDB connection failed:', error.message);
  });