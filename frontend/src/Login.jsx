import { useState } from 'react';
import axios from 'axios';
function Login({ onLogin }) {
    const [name, setName] = useState('');
    const [pass, setPass] = useState('');
    const login = async (e) => {
        e.preventDefault();
        try {
        const res = await axios.post(
                'http://localhost:3000/api/login',
                {
                username: name,
                password: pass
                }
            );
            onLogin(res.data.token);
        } catch (error) {
            alert('Login failed. Check your details.');
        } };
    return (
        <div className="login-container">
            <h1>Equipment Tracker Login</h1>
            <form onSubmit={login}>
                <input
                    type="text"
                    placeholder="Username"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required/>
                <input
                    type="password"
                    placeholder="Password"
                    value={pass}
                    onChange={(e) => setPass(e.target.value)}
                    required/>
                <button type="submit">Login</button>
            </form>
        </div>);}
export default Login;