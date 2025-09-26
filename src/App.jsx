
import './index.css'
import React from 'react';
import Search from './search';
import WeatherInfo from './weatherInfo';
import Weather from './weather';

function App() {
  return (
  <div className='text-center flex justify-center flex-col h-screen items-center bg-[url(https://www.weathercompany.com/wp-content/uploads/2024/01/AdobeStock_359999296-sized.jpg)] bg-cover'>
  <Weather/>
  </div>
  );
}

export default App;
