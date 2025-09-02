
import { useState } from "react";
// import { motion, AnimatePresence } from "framer-motion";
import SearchBox from "./SearchBox";
import InfoBox from "./InfoBox";
// import "./WeatherApp.css";

export default function WeatherApp() {
  const [weatherinfo, setweatherinfo] = useState({
    city: "Delhi",
    feels_like: 25.32,
    grnd_level: 976,
    humidity: 98,
    pressure: 1000,
    sea_level: 1000,
    temp: 24.28,
    temp_max: 24.28,
    temp_min: 24.28,
    weather: "haze",
  });

  const [error, setError] = useState(false); // track error state

  let updateinfo = (newinfo) => {
    if (!newinfo) {
      setError(true);
    } else {
      setError(false);
      setweatherinfo(newinfo);
    }
  };

  const getBackgroundVideo = () => {
    let weather = weatherinfo.weather.toLowerCase();
    let temp = weatherinfo.temp;

    if (weatherinfo.humidity>70) {
      return "/rainny.mp4";
    } else if (temp <= 15) {
      return "/snow.mp4";
    } else {
      return "/Sunny.mp4";
    }
  };

  return (
    <div className="app-container">
      {/* <AnimatePresence mode="wait">
        <motion.video
          key={getBackgroundVideo()}
          autoPlay
          loop
          muted
          playsInline
          className="background-video"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5 }}
        >
          <source src={getBackgroundVideo()} type="video/mp4" />
        </motion.video>
      </AnimatePresence> */}

      <div className="content">
        {/* Heading changes color on error */}
        <h1 style={{ color: error ? "white" : "white" }}>WEATHER APP</h1>

        <SearchBox updateinfo={updateinfo} />
        {!error && (
          <div className="weather-card">
            <InfoBox info={weatherinfo} />
          </div>
        )}
      </div>
    </div>
  );
}