import {useState,useEffect}from 'react';
import { io } from 'socket.io-client';
import axios from 'axios';
import Login from './Login';
import './App.css';
function App() {
  const[equipment,setEquipment]=useState([]);
  const [token, setToken] = useState('');
  const[name,setName]=useState('');
  const[type,setType]=useState('');
  const[status,setStatus]=useState('Available');
  const [editId, setEditId] = useState(null);
  const saveLogin = (newToken) => {
    setToken(newToken);
};

useEffect(() => {

    if (!token) {
        return;
    }

    const loadEquipment = () => {
        axios.get(
            'http://localhost:3000/api/equipment',
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        )
        .then((res) => {
            setEquipment(res.data);
        })
        .catch((error) => {
            console.log(error);
        });
    };

    loadEquipment();

    const socket = io('http://localhost:3000');

    socket.on('equipmentChanged', () => {
        loadEquipment();
    });

    return () => {
        socket.disconnect();
    };

}, [token]);
  const handleSubmit = async (e) => { e.preventDefault();
try {const equipData = {name: name,
      type: type,
      status: status};
      if (editId) {
    const res = await axios.put(
        `http://localhost:3000/api/equipment/${editId}`,
        { name: name,
            type: type,
            status: status },{
            headers: {
                Authorization: `Bearer ${token}`
            } });
  const updatedEquipment = equipment.map((item) => {
    if (item._id === editId) {
      return res.data;
    }
    return item;
  });
  setEquipment(updatedEquipment);
  setEditId(null);
  setName('');
  setType('');
  setStatus('Available');
  return;
}
const result = await axios.post(
    'http://localhost:3000/api/equipment',
    equipData,
    { headers: {
            Authorization: `Bearer ${token}`}
    }
);
    setEquipment((prevEquipment) => [   ...prevEquipment,result.data]);

    setName('');
    setType('');
    setStatus('Available');}
     catch (error) {console.log('Failed to add equipment:', error);
  }
};
const handleEdit = (item) => {
  setEditId(item._id);
  setName(item.name);
  setType(item.type);
  setStatus(item.status);
};
const handleDelete = async (id) => {
  const confirmDelete = window.confirm(
    "Are you sure you want to delete this equipment?"
  );

  if (!confirmDelete) {
    return;
  }
  try {
   await axios.delete(
    `http://localhost:3000/api/equipment/${id}`,
    { headers: {    Authorization: `Bearer ${token}`
          }  }
);

    const updatedEquipment = equipment.filter((item) => {
      return item._id !== id;
    });

    setEquipment(updatedEquipment);

  } catch (error) {
    console.log('Failed to delete equipment:', error);
  }
};
if (!token) {
    return <Login onLogin={saveLogin} />;
}
  return (<div className="table-container">
    <div className="dashboard">
  <div className="count">
    <h3>Total Equipment</h3>
    <h2>{equipment.length}</h2>
  </div>
  <div className="count">
    <h3>Available Equipment</h3>
    <h2>
      {equipment.filter((item) => item.status === 'Available').length}
    </h2>
  </div>
</div><h1>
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
      <th>Action</th>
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
 <td>
  <button type ="button" onClick={()=>handleEdit(item)}>Edit</button>
<button
  type="button"
  onClick={() => handleDelete(item._id)}
>
  Delete
</button>
</td>
      </tr>
    ))}
  </tbody>
</table>
    </div>);
}

export default App;