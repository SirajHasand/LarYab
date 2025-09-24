import React, { useState } from "react";
import { useCities } from "../contexts/CitiesContext";
import CityItem from "./CityItem";
import { Navigate, NavLink } from "react-router-dom";

function CountryItem({ country }) {
  const { cities } = useCities();
  const [showCities, setShowCities] = useState(false);

  const countryCities = cities.filter((city) => city.country === country.country);

  return (
    <li
      className="border-l-5 border-l-green-500 md:flex-1/2 items-center justify-between bg-white hover:bg-blue-50 transition rounded-lg px-1 py-1 md:px-5 md:py-3 shadow-md border border-gray-200 cursor-pointer"
      onClick={() => setShowCities(!showCities)}
    >
     <div className="md:flex items-center gap-2 md:gap-3">
      <span className="text-xs md:text-2xl text-gray-400">{country.emoji}</span>
      <h3 className="font-semibold text-gray-800 text-xs md:text-lg">{country.country}</h3>
    </div>
    { !showCities && <span className="text-xs md:text-sm text-gray-500">{showCities ? "Hide cities ↑" : "View cities →"}</span>
}   {showCities && (
        <ul className="m-3 space-y-1  bg-gray-500 absolute top-10 left-5 md:top-35 md:left-6 min-h-120 max-h-100 w-45  md:min-h-90 md:w-140 overflow-y-scroll overflow-hidden">
                <span className="text-xs md:text-sm bg-gray-500 text-white py-1 px-3">{showCities ? "Hide cities ↑" : "View cities →"}</span>
          {countryCities.map((city) => (
          
        <CityItem city={city} key={city.id} />
          ))}
        </ul>
      )}
    </li>
  );
}

export default CountryItem;
