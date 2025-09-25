import { useState } from 'react'
import axios from 'axios';
import './App.css'

 
  axios.interceptors.response.use(
  response => response,
  error => {
    if (error.response && error.response.status === 302) {
      const location = error.response.headers['location'];
      if (location) {
        window.location.href = location;
      }
    }
    return Promise.reject(error);
  }
);

function App() {
  const [hello, setHello] = useState("");

  const fetchHello = async () => {
    try {
      const res = await axios.get('http://localhost:8080/api/hello', { withCredentials: true });
      setHello(res.data);
    } catch (error) {
      console.error('Error fetching /hello:', error);
      setHello('Error fetching /hello');
    }
  };

  return (
    <>
      <button onClick={fetchHello}>Fetch /hello</button>
      <p>{hello}</p>
    </>
  )
}

export default App
