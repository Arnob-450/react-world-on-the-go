import React from 'react';
import './Country.css'
import { useState } from 'react';

const Country = ({ country, handelVisitedCountry, handelVisitedFlag }) => {
    const [visited , steVisited]= useState(false);
    const handelVisit=()=>{
        visited ? steVisited(false) : steVisited(true);
        handelVisitedCountry(country);
       
    }
    return (
        <div className={`country ${visited? 'country-visited': ''}`}>
            <img src={country.flags.flags.png} alt={country.name.common} />
           <h3> Name: {country.name.common} </h3>
           <p>Capital: {country.population.population}</p>
           <p>Area: {country.area.area} {country.area.area>30000? '(Big Country)': '(Small Country)'}</p>
           <button onClick={handelVisit}>
            {visited? 'Visited': 'Not Visited'}
           </button>
           <button onClick={() => {handelVisitedFlag(country.flags.flags.png)}}>Add Visited Flag</button>

        </div>
    );
};

export default Country;