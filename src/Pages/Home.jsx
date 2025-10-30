import React, { useEffect } from "react";
import WeatherInput from "../components/weatherInput";
import WeatherData from "../components/weatherData";
import { useWeatherContext } from "../weatherContext/weatherContext";
import axios from "axios";

const Home = () => {
  const { city, weatherData, setWeatherData } = useWeatherContext();

  useEffect(() => {
    const fetchWeatherData = async () => {
      if (!city) return;
      const API_KEY = import.meta.env.VITE_API_KEY;
      const BASE_URL = "https://api.openweathermap.org/data/2.5/weather";
      try {
        const response = await axios.get(
          `${BASE_URL}?q=${city}&appid=${API_KEY}&units=metric`
        );
        if (response.status === 200) {
          setWeatherData(response.data);
        } else {
          console.error("Error fetching weather data.");
        }
      } catch (error) {
        console.error(error);
      }
    };

    fetchWeatherData();
  }, [city, setWeatherData]);

  return (
    <div>
      {city ? <WeatherData /> : <WeatherInput />}
    </div>
  );
};

export default Home;
