import React, { useEffect } from "react";
import { useWeatherContext } from "../weatherContext/weatherContext";
import axios from "axios";
import { FaTemperatureHigh } from "react-icons/fa";
import { BsDropletHalf } from "react-icons/bs";
import { SlLocationPin } from "react-icons/sl";
import cloudPng from "../assets/cloudPng.png";

const WeatherData = () => {
  const { weatherData } = useWeatherContext();

  const getBackgroundColor = (weather) => {
    if (!weather) return "from-blue-400 to-blue-600";
    const condition = weather.toLowerCase();
    if (condition.includes("clear")) return "from-yellow-400 to-orange-500";
    if (condition.includes("clouds")) return "from-gray-400 to-gray-600";
    if (condition.includes("rain")) return "from-blue-500 to-blue-700";
    if (condition.includes("snow")) return "from-blue-200 to-blue-400";
    return "from-blue-400 to-blue-600";
  };
  if (!weatherData) {
    return (
      <div className="h-screen w-full bg-gradient-to-r from-blue-400 to-blue-600 flex justify-center items-center">
        <div className="animate-spin rounded-full h-32 w-32 border-t-2 border-b-2 border-white"></div>
      </div>
    );
  }
  return (
    <div
      className={`h-screen w-full bg-gradient-to-r ${getBackgroundColor(
        weatherData.weather[0].main
      )} flex justify-center items-center`}
    >
      <div className="bg-white p-6 rounded shadow-lg w-[80%] md:w-[30%]">
        <h1 className="text-[1.1rem] border-b-[1px] pb-[10px] border-[grey] font-semibold text-center text-[#43AEFC]">
          Weather Details
        </h1>
        <img
          className="w-[250px] h-[100px] m-auto object-contain mt-[10px]"
          src={cloudPng}
          alt=""
        />
        <h1 className="text-[3rem] font-bold text-center my-[10px] ">
          {Math.floor(weatherData.main.temp)}°C
        </h1>
        <p className="text-lg font-semibold text-center">
          {weatherData.weather[0].main}
        </p>
        <div className="flex items-center justify-center  mt-[5px]">
          <SlLocationPin
            style={{
              color: "grey",
              width: "20px",
              height: "15px",
              marginRight: "5px",
            }}
          />
          <p className="text-lg font-semibold text-center">
            {weatherData.name}, {weatherData.sys.country}
          </p>
        </div>
        <div className="flex justify-evenly border-t-[1px] border-[grey] mt-[20px] ">
          <div className="flex pt-[6px] items-center">
            <FaTemperatureHigh
              style={{
                color: "#43AEFC",
                width: "20px",
                height: "20px",
                marginRight: "5px",
              }}
            />
            <div>
              <p className="font-bold">
                {Math.floor(weatherData.main.feels_like)}°C
              </p>
              <p className="text-[10px]">Feels like</p>
            </div>
          </div>
          <div className="border-1 border"></div>
          <div className="flex pt-[6px] items-center">
            <BsDropletHalf
              style={{
                color: "#43AEFC",
                width: "20px",
                height: "20px",
                marginRight: "5px",
              }}
            />
            <div>
              <p className="font-bold">{weatherData.main.humidity}%</p>
              <p className="text-[10px]">Humidity</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WeatherData;
