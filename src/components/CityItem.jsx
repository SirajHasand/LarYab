import React from "react";
import { Link } from "react-router-dom";
import { useCities } from "../contexts/CitiesContext";

const formatDate = (date) =>
  new Intl.DateTimeFormat("en", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(date));

function CityItem({ city }) {
  const { currentCity, deleteCity } = useCities(); // deleteCity function from context
  const { cityName, emoji, date, id, position } = city;

  return (
    <li>
      {/* Left side */}
      <Link
        to={`/app/cities/${id}?lat=${position.lat}&lng=${position.lng}`}
        className={`flex gap-3  justify-between 
       bg-gray-500 hover:bg-gray-600 transition 
       rounded-md px-1 md:px-4 py-2 shadow-sm m-2 cursor-pointer
        border-l-6 border-green-500 flex-col md:flex-row
        ${id === currentCity?.id ? "border-2 border-green-400" : ""}`}
      >
        <div className="flex  items-start left-0 gap-3 w-2 md:w-2xs ">
          <span className="text-xl text-gray-200">{emoji}</span>
          <h3 className="font-semibold text-gray-300">{cityName}</h3>
        </div>

        {/* Right side */}
        <div className="flex items-center gap-3 text-sm text-gray-400">
          <time dateTime={date}>{formatDate(date)}</time>
          <button
            onClick={(e) => {
              e.preventDefault(); 
              deleteCity(id);
            }}
            className="bg-red-500 hover:bg-red-600 text-white rounded-full w-6 h-6 flex items-center justify-center font-bold cursor-pointer"
            title="Delete city"
          >
            &times;
          </button>
        </div>
      </Link>
    </li>
  );
}

export default CityItem;
