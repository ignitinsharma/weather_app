import React, { useState } from "react";
import axios from "axios";
import { useWeatherContext } from "../weatherContext/weatherContext";

const WeatherInput = () => {
  const { setCity } = useWeatherContext();
  const [cityInput, setCityInput] = useState("");

  const handleInputChange = (event) => {
    setCityInput(event.target.value);
  };

  const handleSearch = () => {
    if (cityInput.trim() === "") {
      alert("City name cannot be empty.");
      return;
    }

    setCity(cityInput);
  };

  const handleGetCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const API_KEY = import.meta.env.VITE_API_KEY;
          const BASE_URL = "https://api.openweathermap.org/data/2.5/weather";
          const { latitude, longitude } = position.coords;
          axios
            .get(
              `${BASE_URL}?lat=${latitude}&lon=${longitude}&appid=${API_KEY}`
            )
            .then((response) => {
              setCity(response.data.name);
            })
            .catch((error) => {
              console.error("Error fetching city data.", error);
            });
        },
        (error) => {
          console.error("Error getting current location.", error);
        }
      );
    } else {
      console.error("Geolocation is not supported by this browser.");
    }
  };

  const handleInputKeyPress = (event) => {
    if (event.key === "Enter") {
      handleSearch();
    }
  };

  return (
    <div className="h-screen w-full bg-gradient-to-r from-blue-400 to-blue-600 flex justify-center items-center">
      <div className="bg-white p-8 rounded-lg shadow-lg flex flex-col w-[80%] md:w-[30%]">
        <h1 className="text-2xl font-bold text-center text-gray-700 mb-6">
          Weather App
        </h1>
        <input
          type="text"
          value={cityInput}
          onChange={handleInputChange}
          onKeyPress={handleInputKeyPress}
          placeholder="Enter city name"
          className="p-3 mb-4 border border-gray-300 rounded-lg text-center focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        <div className="flex items-center my-4">
          <hr className="flex-1 border-gray-300" />
          <p className="mx-4 text-gray-500">or</p>
          <hr className="flex-1 border-gray-300" />
        </div>
        <button
          className="p-3 font-semibold text-white rounded-lg bg-blue-500 hover:bg-blue-600 transition-colors"
          onClick={handleGetCurrentLocation}
        >
          Get Device Location
        </button>
      </div>
    </div>
  );
};

export default WeatherInput;
