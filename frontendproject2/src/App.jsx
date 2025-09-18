import { useState } from 'react'
import './App.css'
import { Link } from 'react-router-dom';

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div id='header'> 2400031198-Tejith</div>

      <br />
      <div className="intro-text">
        Sairaam!!!
      </div>
      <div id='section'>
        <div className='card'>
          <img src="images/macha.jpeg" height="200px" alt="" />
          <label><Link to="/Page1"> Go To Page1 </Link>
          </label>
        </div>
        <div className='card'>
          <img src="images/punju3.jpeg" height="200px" alt="" />
          <label><Link to="/Page2"> Go To Page2 </Link>
          </label>
        </div>
        <div className='card'>
          <img src="images/punju2.jpeg" height="200px" alt="" />
          <label><Link to="/Page3"> Go To Page3 </Link>
          </label>
        </div>
        <div className='card'>
          <img src="images/punju.jpeg" height="200px" alt="" />
          <label><Link to="/Page4"> Go To Page4 </Link>
          </label>
        </div>
        <div className='card'>
          <img src="images/punju5.jpg" height="200px" alt="" />
          <label><Link to="/Page5"> Go To Page5 </Link>
          </label>
        </div>
        <div className='card'>
          <img src="images/macha1.jpg" height="200px" alt="" />
          <label><Link to="/Page6"> Go To Page6 </Link>
          </label>
        </div>
      </div >
      <div id='footer'>
        Copyright @ Tejith. All rights reserved.
      </div>
    </>
  )
}

export default App
