import React, { use } from 'react';
import Country from '../Country/Country';
import { useState } from 'react';
import './Countries.css'

const Countries = ({ countriesPromise }) => {
    const[visitedCountries, setVisitedCountries] = useState([]);
    const[visitedFlags, setVisitedFlags] = useState([]);

    const handelVisitedCountry=(country)=>{
       const newVisitedCountries = [...visitedCountries, country];
       setVisitedCountries(newVisitedCountries);
    }

    const handelVisitedFlag = (flag)=>{
       console.log(flag);
       const newVisitedFlags = [...visitedFlags, flag];
       setVisitedFlags(newVisitedFlags);
    };

    const countriesData = use(countriesPromise);
    const countries = countriesData.countries;
    
    return (
        <div>
           <h1>In the countries: {countries.length}</h1> 
           <h3>Total country visited:{visitedCountries.length}</h3>
           <h3>Total flags visited:{visitedFlags.length}</h3>
           <ol>
               {
                visitedCountries.map(country=><li key={country.cca3.cca3}>{country.name.common}</li>)
               }
           </ol>
           <div className='visited-flag-container'>
                {
                    visitedFlags.map((flag, index)=> <img src={flag} alt="Visited Flag" key={index} />)
                }
           </div>
           <div className='countries'>
             {
                countries.map(country=><Country key={country.cca3.cca3} country={country} handelVisitedCountry={handelVisitedCountry} handelVisitedFlag={handelVisitedFlag}>

                </Country>)
             }
           </div>
            
        </div>
    );
};

export default Countries;