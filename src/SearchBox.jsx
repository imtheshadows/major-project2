import TextField from "@mui/material/TextField";
import "./SearchBox.css";
import Button from "@mui/material/Button";
import { useState } from "react";

export default function SearchBox({ updateInfo }) {
  let [city, setCity] = useState("");
  let [error, setError] = useState(false);

  const API_URL = "http://api.openweathermap.org/geo/1.0/direct";
  const API_KEY = "f76818a95c0ab5d1b69a9d9ca3fcdba9";
  const Weather_API_KEY = "https://api.openweathermap.org/data/2.5/weather";

  let handleChange = (evt) => {
    setCity(evt.target.value);
  };

  let getWeatherInfo = async (address) => {
    try {
      let weather = await fetch(
        `${Weather_API_KEY}?lat=${address.lat}&lon=${address.lon}&appid=${API_KEY}&units=metric`
      );
      let result = await weather.json();

      let mausam = {
        city: city,
        temp: result.main.temp,
        tempMin: result.main.temp_min,
        tempMax: result.main.temp_max,
        humidity: result.main.humidity,
        feelsLike: result.main.feels_like,
        weather: result.weather[0].description,
      };
      return mausam;
    } catch (err) {
      setError(true);
    }
  };
  let getLocationInfo = async () => {
    try {
      let response = await fetch(
        `${API_URL}?q=${city}&limit=4&appid=${API_KEY}&units=metric`
      );
      let jsonResponse = await response.json();
      if (!jsonResponse || jsonResponse.length === 0) {
        throw new Error("no API");
      }

      let result = {
        lat: jsonResponse[0].lat,
        lon: jsonResponse[0].lon,
      };
      return await getWeatherInfo(result);
    } catch (err) {
      setError(true);
      return null;
    }
  };

  let handleSubmit = async (event) => {
    event.preventDefault();
    let newInfo = await getLocationInfo();
    updateInfo(newInfo);
    setCity("");
  };

  return (
    <div className="SearchBox">
      <h3>Search weather</h3>
      <form onSubmit={handleSubmit}>
        <TextField
          id="standard-basic"
          label="City Name"
          variant="standard"
          required
          value={city}
          onChange={handleChange}
        />
        <br />
        <br />
        <Button variant="contained" type="submit">
          Send
        </Button>
      </form>
      {error && <p>No such place exists.</p>}
    </div>
  );
}
