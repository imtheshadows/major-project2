import SearchBox from "./SearchBox";
import InfoBox from "./InfoBox";
import { useState } from "react";

export default function WeatherApp() {
  const [weatherInfo, setWeatherInfo] = useState({
    city: "Wonderland",
    feelsLike: 26.06,
    humidity: 57,
    temp: 26.06,
    tempMax: 26.06,
    tempMin: 26.06,
    weather: "haze",
  });

  let updateInfo = (newInfo) => {
    setWeatherInfo(newInfo);
  };
  console.log(weatherInfo);
  return (
    <div style={{ textAlign: "center" }}>
      <h2>Weather</h2>
      <SearchBox updateInfo={updateInfo} />
      <InfoBox info={weatherInfo} />
    </div>
  );
}
