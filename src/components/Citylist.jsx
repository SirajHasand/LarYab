import React from 'react'
import Spinner from './Spinner'
import CityItem from './CityItem'
import Message from './Message'
import { useCities } from '../contexts/CitiesContext'

function Citylist() {
  const { cities, isLoading } = useCities();

  if (isLoading) return <Spinner />;

  if (!cities.length) {
    return (
      <Message message="Add your first city by clicking on 
        a city on the map"/>
    );
  }

  return (
    <div className="h-[55vh] max-h-[70vh] overflow-y-auto pr-2">
      <ul className="space-y-2">
        {cities.map(city => (
          <CityItem city={city} key={city.id} />
        ))}
      </ul>
    </div>
  );
}

export default Citylist
