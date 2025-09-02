//infoBox.jsx
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import './InfoBox.css';

// Weather icons
import AcUnitIcon from '@mui/icons-material/AcUnit';       // cold
import ThunderstormIcon from '@mui/icons-material/Thunderstorm'; // rainy
import WbSunnyIcon from '@mui/icons-material/WbSunny';     // sunny/hot
import CloudIcon from '@mui/icons-material/Cloud';         // cloudy/fog fallback

export default function InfoBox({ info }) {
  const INIT_IMG =
    "https://images.unsplash.com/photo-1594478277883-5456bed0d4bc?w=500&auto=format&fit=crop&q=60";

  const HOT_URL =
    "https://images.unsplash.com/photo-1546274527-9327167dc1f5?w=600&auto=format&fit=crop&q=60";
  const RAINY_URL =
    "https://images.unsplash.com/photo-1641673132450-e757bb9fa1c9?q=80&w=1171&auto=format&fit=crop";
  const COLD_URL =
    "https://images.unsplash.com/photo-1612119276551-be9efb8ea36a?w=600&auto=format&fit=crop";

  if (!info) {
    return (
      <div className="InfoBox">
        <h3 style={{ color: "red" }}>
          ⚠ No weather data available. Try searching again.
        </h3>
      </div>
    );
  }

  // Decide background image
  let weatherImg = INIT_IMG;
  const weather = info.weather?.toLowerCase() || "";

  if (info.humidity>80) {
    weatherImg = RAINY_URL;
  } else if (info.temp <= 15) {
    weatherImg = COLD_URL;
  } else if (info.temp > 15) {
    weatherImg = HOT_URL;
  }

  // Decide weather icon
  let weatherIcon;
  if (weather.includes("rain")) {
    weatherIcon = <ThunderstormIcon />;
  } else if (weather.includes("cloud") || weather.includes("fog")) {
    weatherIcon = <CloudIcon />;
  } else if (info.temp > 15) {
    weatherIcon = <WbSunnyIcon />;
  } else {
    weatherIcon = <AcUnitIcon />;
  }

  return (
    <div className="InfoBox">
      <div className="cardcontainer">
        <Card sx={{ maxWidth: 345 }}>
          <CardMedia sx={{ height: 140 }} image={weatherImg} title="weather" />
          <CardContent>
            <Typography gutterBottom variant="h5" component="div">
              {info.city || "Unknown City"} {weatherIcon}
            </Typography>
            <Typography
              variant="body2"
              sx={{ color: "text.secondary" }}
              component={"span"}
            >
              <p><b>Temperature = {info.temp ?? "-"}°C</b></p>
              <p><b>Humidity = {info.humidity ?? "-"}</b></p>
              <p><b>Temp_Min = {info.temp_min ?? "-"}°C</b></p>
              <p><b>Temp_Max = {info.temp_max ?? "-"}°C</b></p>
              <p><b>Pressure = {info.pressure ?? "-"}</b></p>
              <p><b>Sea_Level = {info.sea_level ?? "-"}</b></p>
              <p><b>Ground_Level = {info.grnd_level ?? "-"}</b></p>
              <p>
                <b>
                The weather can be described as{" "}
                <i>{info.weather ?? "unknown"}</i> feels like{" "}
                <i>{info.feels_like ?? "-"}°C</i>
                </b>
              </p>
            </Typography>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}