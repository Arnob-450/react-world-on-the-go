import React from 'react';
import './Country.css'

const Country = ({ country }) => {
   
    const handelVisit=()=>{
        console.log('Button Clocked')
    }
    return (
        <div className='country'>
            <img src={country.flags.flags.png} alt={country.name.common} />
           <h3> Name: {country.name.common} </h3>
           <p>Capital: {country.population.population}</p>
           <p>Area: {country.area.area} {country.area.area>30000? '(Big Country)': '(Small Country)'}</p>
           <button onClick={handelVisit}>Not Visited</button>

        </div>
    );
};

export default Country;