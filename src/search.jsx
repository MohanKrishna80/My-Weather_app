import "@fontsource/roboto/700.css";
import Button from "@mui/material/Button";
import { useState } from "react";

export default function Search({update}) {
  let [city, setCity] = useState("");
   let [error, setError] = useState("");
  let URL="https://api.openweathermap.org/data/2.5/weather?"
  let KEY="08db586f4bc84fd1c5df1446afc7ee90"

  const final_URL=`${URL}q=${city}&appid=${KEY}&units=metric`

  const handleChange = (evt) => {
    let newval = evt.target.value;

    setCity(newval);
  };
  
  
  const getWeather=async()=>{
    try{
      
      let response=await fetch(final_URL)
      let result=await response.json()
      
      if (result.cod !== 200) {   
        setError("Doesn't Exist ! Enter a valid city");
        setCity("")
        return;
      }
      let info={
         City:city,
         feels_Like:result.main.feels_like,
         humidity:result.main.humidity,
         temp:result.main.temp,
         min_temp:result.main.temp_min,
         max_temp:result.main.temp_max
      }
      console.log(info)
      update(info)
      setCity("")
      setError("")
      
     }catch(err){
       throw err
     }
    }

  return (
    <div className="flex items-center flex-col justify-center gap-2 mt-5">
      
      <input
        type="text"
        placeholder="Search City" 
        className="border-gray-400 border-2 outline-none p-2 rounded-md w-80"
        value={city}
        onChange={handleChange}
       
      />
      {error && <p className="text-red-600 bg-white px-4 rounded-sm">{error}</p>} 
      
      <br />
     
      <Button variant="contained" onClick={getWeather}>Get Weather</Button>
    </div>
  );
}
