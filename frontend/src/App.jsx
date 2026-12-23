import {useState,useEffect}from 'react';
import axios from 'axios';
import './App.css';
function App() {
  const[equipment,setEquipment]=useState([]);
  const[name,setName]=useState('');
  const[type,setType]=useState('');
  const[status,setStatus]=useState('Available');
  useEffect(()=>{axios.get('http://localhost:3000/api/equipment')
    .then((res) => {
      setEquipment(res.data);
    })
    .catch((e) => {
      console.log('Error fetching equipment:', e);
    });
   
  },[]);
  const handleSubmit = async (e) => { e.preventDefault();
try {const equipData = {name: name,
      type: type,
      status: status};
const result = await axios.post(
      'http://localhost:3000/api/equipment',
      equipData );

    setEquipment((prevEquipment) => [   ...prevEquipment,result.data]);

    setName('');
    setType('');
    setStatus('Available');}
     catch (error) {console.log('Failed to add equipment:', error);
  }
};
  return (<div className="table-container"><h1>
    Equipment Tracker</h1><form onSubmit={handleSubmit}>
      <input type ="text"
      placeholder="Equipment Name"
      value={name}
      onChange={(e)=>setName(e.target.value)}/>
      <input type ="text"
      placeholder="Equipment Type"
      value={type}
      onChange={(e)=>setType(e.target.value)}/>
      <select value={status}
        onChange={(e)=>setStatus(e.target.value)}>
          <option value="Available">Available</option>
          <option value="In use">In use</option>
          <option value="Maintenance">Maintenance</option>

      </select>
      <button type="submit">Add Equipment</button>
    </form>
    <table className="equipment-table">
  <thead>
    <tr>
      <th>Name</th>
      <th>Type</th>
      <th>Status</th>
    </tr>
  </thead>
  <tbody>
    {equipment.map((item) => (
      <tr key={item._id}>
        <td>{item.name}</td>
        <td>{item.type}</td>
        <td>
  {item.status === 'Available' && (
    <span className="available">Available</span>
  )}

  {item.status === 'In use' && (
    <span className="in-use">In Use</span>
  )}

  {item.status === 'Maintenance' && (
    <span className="maintenance">Maintenance</span>
  )}
</td>
      </tr>
    ))}
  </tbody>
</table>
    </div>);
}

export default App;