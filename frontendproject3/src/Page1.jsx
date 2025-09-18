import React, { Component } from 'react'
import './css/Page1.css';
import axios from 'axios'
export default class Page1 extends Component {
    constructor(props) {
        super(props);
        this.state = {
            city: '',
            weather: null
        };
    }

    handleChange = (e) => {
        this.setState({ city: e.target.value });
    };

    getWeather = () => {
        const apiKey = '85f96737d732e593adc33abd31ff2ad6'; // Replace with your OpenWeatherMap API key
        axios
            .get(`https://api.openweathermap.org/data/2.5/weather?q=${this.state.city}&appid=${apiKey}&units=metric`)
            .then((res) => {
                this.setState({ weather: res.data });
            });
    };
    render() {
        return (
            <div className="center-container">
                <h1>Weather App</h1>
                <input
                    type="text"
                    placeholder="Enter city"
                    onChange={this.handleChange}
                    style={{ marginBottom: "10px", padding: "8px" }}
                />
                <button onClick={this.getWeather} style={{ padding: "8px 16px" }}>
                    Get Weather
                </button>

                {this.state.weather && (
                    <div style={{ marginTop: "20px", textAlign: "center" }}>
                        <h2>{this.state.weather.name}</h2>
                        <p>Temperature: {this.state.weather.main.temp} °C</p>
                        <p>{this.state.weather.weather[0].description}</p>
                    </div>
                )}
            </div>
        );
    }

}
