import React, { Component } from 'react'
import './css/Page6.css';

export default class Page6 extends Component {
    render() {
        return (
            <>

                <div id='header'>header</div>

                <div id='section'>
                    <div className='card'>
                        <img src="images/punju4.jpg" height="200px" alt="" />
                        <label>punju</label>
                    </div>
                    <div className='card'>
                        <img src="images/punju5.jpg" height="200px" alt="" />
                        <label>unique gamer</label>
                    </div>
                    <div className='card'>
                        <img src="images/macha.jpeg" height="200px" alt="" />
                        <label>Aggi petti macha</label>
                    </div>
                </div>



                <div id='footer'>footer</div>

            </>
        )
    }
}
