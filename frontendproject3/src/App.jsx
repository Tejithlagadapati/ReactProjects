import { useState } from 'react'
import './App.css'
import { Link } from 'react-router-dom';
function App() {
  const [count, setCount] = useState(0)

  return (
    <><div id='header'>2400031198</div><div id='section'><Link to="/Page1"> Go To Page1 </Link></div></>
  )
}


export default App
