import React, { Component } from 'react'
import { Link } from 'react-router-dom';
import './css/Page2.css';
export default class Page2 extends Component {
    render() {
        return (

            <div className='main'>
                <center>
                    <h1> hello klu</h1>
                </center>
                <br /><br />
                <Link to="/Page1"> Go To Page1 </Link>
                <br /><br />
                <div className='tejith'>

                    <Link to="/"> GO TO HOME </Link>
                </div>
                <div id='test'>
                    <h4> welcome to css basics</h4>
                </div>
            </div>


        )
    }

}

