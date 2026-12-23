import {useState,useEffect}from 'react';
import axios from 'axios';
import './App.css';
function App() {
  const[equipment,setEquipment]=useState([]);
  useEffect(()=>{axios.get('http://localhost:3000/api/equipment')
    .then((res) => {
      setEquipment(res.data);
    })
    .catch((e) => {
      console.log('Error fetching equipment:', e);
    });
   
  },[]);
  return (<div><h1>
    Equipment Tracker</h1>
    <ul>
      {equipment.map((item)=>(<li key={item._id}>
        {item.name}- {item.type} - {item.status}
        </li>))}
    </ul>
    </div>);
}

export default App;