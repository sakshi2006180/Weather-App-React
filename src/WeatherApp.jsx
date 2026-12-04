import SearchBox from "./SearchBox";
import InfoBox from "./InfoBox";
import { useState } from "react";

export default function weatherApp(){
    const [weatherInfo, setWeatherInfo] = useState({
        city:"pune",
        feelsLike: 24.9,
humidity: 75,
temp: 24.44,
tempMax: 24.44,
tempMin: 24.4,
weather:"haze",
    });

    let updateInfo = (newInfo) => {
        setWeatherInfo(newInfo);
    }
    return (
        <div style = {{textAlign:"center"}}>
            <h2>Weather App</h2>
            <SearchBox updateInfo={updateInfo}/>
            <InfoBox info={weatherInfo}/>
        </div>
    )
}