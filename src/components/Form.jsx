import { useState } from "react";
import Button from "./Button";
import { useNavigate } from "react-router-dom";

export function convertToEmoji(countryCode) {
  const codePoints = countryCode
    .toUpperCase()
    .split("")
    .map((char) => 127397 + char.charCodeAt());
  return String.fromCodePoint(...codePoints);
}

function Form() {
    const navigate = useNavigate()
  const [cityName, setCityName] = useState("");
  const [country, setCountry] = useState("");
  const [date, setDate] = useState("");
  const [notes, setNotes] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log({ cityName, country, date, notes });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="w-40 md:w-70 mx-2  md:max-w-lg md:mx-auto bg-gray-600 shadow-lg rounded-lg p-5 space-y-4"
    >
      <h2 className="text-sm md:text-xl font-bold text-center text-white">
        Add a New Trip
      </h2>

      {/* City Name */}
      <div className="flex flex-col">
        <label
          htmlFor="cityName"
          className="mb-1 text-xs md:text-sm font-medium text-gray-300"
        >
          City name
        </label>
        <input
          id="cityName"
          type="text"
          placeholder="Enter city name"
          onChange={(e) => setCityName(e.target.value)}
          value={cityName}
          className="border border-gray-300 rounded-md px-2 py-1 focus:ring-2 focus:ring-blue-500 focus:outline-none text-xs md:text-sm"
        />
      </div>

      {/* Date */}
      <div className="flex flex-col">
        <label
          htmlFor="date"
          className="mb-1 text-xs md:text-sm font-medium text-gray-300"
        >
          When did you go to {cityName || "the city"}?
        </label>
        <input
          id="date"
          type="date"
          onChange={(e) => setDate(e.target.value)}
          value={date}
          className="border border-gray-300 rounded-md px-2 py-1 focus:ring-2 focus:ring-blue-500 focus:outline-none text-xs md:text-sm"
        />
      </div>

      {/* Notes */}
      <div className="flex flex-col">
        <label
          htmlFor="notes"
          className="mb-1 text-xs md:text-sm font-medium text-gray-300"
        >
          Notes about your trip to {cityName || "the city"}
        </label>
        <textarea
          id="notes"
          rows="2"
          placeholder="Write your trip notes here..."
          onChange={(e) => setNotes(e.target.value)}
          value={notes}
          className="border border-gray-300 rounded-md px-2 py-1 focus:ring-2 focus:ring-blue-500 focus:outline-none text-xs md:text-sm resize-none"
        />
      </div>

      {/* Buttons */}
      <div className="flex justify-between items-center">
         <Button type="primary" >Add</Button>
        <button
          type="button"
          className="bg-gray-200 text-gray-700 px-2 md:px-4 py-1.5 rounded-md hover:bg-gray-300 transition text-xs md:text-sm cursor-pointer"
        onClick={()=>navigate(-1)}
        >
          &larr; Back
        </button>
      </div>
    </form>
  );
}

export default Form;
