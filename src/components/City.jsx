import React, { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useCities } from "../contexts/CitiesContext";
import Spinner from "./Spinner";

const formatDate = (date) =>
  date
    ? new Intl.DateTimeFormat("en", {
        day: "numeric",
        month: "long",
        year: "numeric",
        weekday: "long",
      }).format(new Date(date))
    : "";

function City() {
  const navigate = useNavigate();
  const { id } = useParams();
  const { getCity, currentCity, isLoading } = useCities();

  useEffect(() => {
    getCity(id);
  }, [id]);

  if (isLoading) return <Spinner />;

  if (!currentCity) {
    return (
      <div className=" justify-center items-center ">
        <p className="text-white text-lg">Loading city details...</p>
      </div>
    );
  }

  const { cityName, emoji, date, notes } = currentCity;

  return (
    <div className="flex justify-center items-center  px-4">
      <div className="bg-gray-600 shadow-xl rounded-2xl p-4 sm:p-6 max-w-sm w-full sm:max-w-md md:max-w-lg">
        {/* Title */}
        <h3 className="text-sm md:text-xl font-semibold mb-3 flex items-center gap-2 text-white">
          <span className="text-sm md:text-2xl">{emoji}</span> {cityName}
        </h3>

        {/* Date */}
        <div className="mb-4">
          <p className="text-gray-300 text-xs md:text-sm sm:text-base ">
            You went to <span className="font-medium">{cityName}</span> on{" "}
            {formatDate(date)}
          </p>
        </div>

        {/* Notes */}
        {notes && (
          <div className="mb-4">
            <h6 className="text-xs md:text-sm text-gray-200">Your Notes</h6>
            <p className="text-xs md:text-sm text-gray-300 italic">{notes}</p>
          </div>
        )}

        {/* Wikipedia link */}
        <div>
          <h6 className="text-xs md:text-sm text-gray-200">Learn More</h6>
          <a
            href={`https://en.wikipedia.org/wiki/${cityName}`}
            target="_blank"
            rel="noreferrer"
            className="text-blue-400 hover:underline text-xs md:text-sm"
          >
            Check out {cityName} on Wikipedia &rarr;
          </a>
        </div>

        {/* Back button */}
        <div className="flex mt-4">
          <button
            type="button"
            className="text-gray-200 border px-4 py-1.5 rounded-md hover:bg-gray-300 hover:text-gray-800 transition text-xs md:text-sm cursor-pointer"
            onClick={() => navigate(-1)}
          >
            &larr; Back
          </button>
        </div>
      </div>
    </div>
  );
}

export default City;
