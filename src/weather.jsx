import { useState } from "react";
import Search from "./search";
import WeatherInfo from "./weatherInfo";

export default function Weather() {
  const [info, setInfo] = useState({
    city:"yemmiganur",
    feels_Like: "20",
    humidity: "20",
    temp: "20",
    min_temp: "20",
    max_temp: "20",
  });

  let updateInfo=(res)=>{
setInfo(res)
  }
  return (
    <div className="mt-2 ">
      <h1 className="text-5xl text-white underline ">Weather App</h1>
      <Search update={updateInfo}/>
      <WeatherInfo info={info} />
    </div>
  );
}
