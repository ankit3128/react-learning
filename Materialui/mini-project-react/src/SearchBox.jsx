import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import "./SearchBox.css";
import { useState } from "react";

export default function SearchBox({ updateinfo }) {
  let [city, setCity] = useState("");
  let [error, seterr] = useState(false);

  const API_URL = "https://api.openweathermap.org/data/2.5/weather";
  const API_KEY = "49063db37fdc475963ac58d6f5d97f82";
  let getWeatherInfo = async () => {
    try {
      let response = await fetch(
        `${API_URL}?q=${city}&appid=${API_KEY}&units=metric`
      );
      let jsonres = await response.json();
      console.log(jsonres);

      if (String(jsonres.cod) !== "200") {
        seterr(true);
        updateinfo(null);
        return;
      }

      let result = {
        city: jsonres.name,
        temp: jsonres.main.temp,
        temp_min: jsonres.main.temp_min,
        temp_max: jsonres.main.temp_max,
        humidity: jsonres.main.humidity,
        pressure: jsonres.main.pressure,
        weather: jsonres.weather[0].description,
        feels_like: jsonres.main.feels_like,
        sea_level: jsonres.main.sea_level || "-",
        grnd_level: jsonres.main.grnd_level || "-",
      };

      seterr(false);
      updateinfo(result);
    } catch (err) {
      console.error("Fetch error:", err);
      seterr(true);
      updateinfo(null);
    }
  };

  let handleChange = (event) => {
    setCity(event.target.value);
  };

  let handleSubmit = async (event) => {
    event.preventDefault();
    await getWeatherInfo();
    setCity("");
  };

  return (
    <div className="SearchBox">
      <form onSubmit={handleSubmit}>
        <TextField
          id="city"
          label="City Name"
          variant="outlined"
          required
          value={city}
          onChange={handleChange}
          sx={{
            input: { color: error ? "white" : "white" },
            label: { color: error ? "red" : "white" },
            "& .MuiOutlinedInput-root": {
              backgroundColor: error ? "black" : "transparent",
              "& fieldset": { borderColor: error ? "red" : "white" },
              "&:hover fieldset": { borderColor: error ? "red" : "lightblue" },
              "&.Mui-focused fieldset": { borderColor: error ? "red" : "aqua" },
            },
          }}
        />
        <br />
        <br />
        <Button variant="contained" type="submit">
          Search
        </Button>

        {error && (
          <p style={{ color: "red", fontWeight: "bold", marginTop: "10px" }}>
            ⚠ NO SUCH PLACE EXISTS.
          </p>
        )}
      </form>
    </div>
  );
}