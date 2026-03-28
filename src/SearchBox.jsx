import { useState } from "react";
import TextField from "@mui/material/TextField";
import Button from '@mui/material/Button';
import "./SearchBox.css";

export default function SearchBox({ updateInfo }) {

    let [city, setCity] = useState("");
    let [error, setError] = useState(false); // 🔥 error state add

    const API_URL = "https://api.openweathermap.org/data/2.5/weather";
    const API_KEY = "f9bb20c11c7cb17507f57c86a97711de";

    let getWeatherInfo = async () => {
        try {  // 🔥 try start

            let response = await fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metric`);
            let jsonResponse = await response.json();

            // 🔥 invalid city check
            if (jsonResponse.cod === "404") {
                throw new Error("City not found");
            }

            let result = {
                city: city,
                temp: jsonResponse.main.temp,
                tempMin: jsonResponse.main.temp_min,
                tempMax: jsonResponse.main.temp_max,
                humidity: jsonResponse.main.humidity,
                feelsLike: jsonResponse.main.feels_like,
                weather: jsonResponse.weather[0].description,
            };

            console.log(result);
            setError(false); // reset error
            return result;

        } catch (err) {   // 🔥 catch
            console.log(err);
            setError(true); // set error
            return null;
        }
    };

    let handelChange = (evt) => {
        setCity(evt.target.value);
    };

    let handelsubmit = async (evt) => {
        evt.preventDefault();
        console.log(city);
        setCity("");

        let newinfo = await getWeatherInfo();

        // 🔥 only update if data valid
        if (newinfo) {
            updateInfo(newinfo);
        }
    };

    return (
        <div className="SearchBox">
            <form onSubmit={handelsubmit}>
                <TextField
                    id="city"
                    label="City Name"
                    variant="outlined"
                    required
                    value={city}
                    onChange={handelChange}
                />
                <br></br><br></br>
                <Button variant="contained" type="submit">Search</Button>
            </form>

            {/* 🔥 error message */}
            {error && <p style={{ color: "red" }}>Place does not exist!</p>}
        </div>
    );
}