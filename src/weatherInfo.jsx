import * as React from "react";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";
import CardActionArea from "@mui/material/CardActionArea";

let rain_url =
  "https://media.istockphoto.com/id/2166330742/photo/mumbai-monsoon-man.webp?a=1&b=1&s=612x612&w=0&k=20&c=XJBghA5CIenFGXTSGy62e2xAplxVCJOjj_39h2FKUWs=";
let sunny_url =
  "https://images.unsplash.com/photo-1605158080227-fd61e78bdc8b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fHN1bm55JTIwc2t5fGVufDB8fDB8fHww";
let windy_url =
  "https://images.unsplash.com/photo-1576177275732-ae59a360969c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8d2luZHklMjBza3l8ZW58MHx8MHx8fDA%3D";

export default function WeatherInfo({ info }) {

  const humidity = Number(info.humidity);

  let imageUrl = sunny_url; 
  if (humidity >= 70) {
    imageUrl = rain_url;
  } else if (humidity >= 40) {
    imageUrl = windy_url;
  }

  return (
    <Card
      sx={{ maxWidth: 345 }}
      className="mt-4 border-2 border-white"
    >
      <CardActionArea>
        <CardMedia
          component="img"
          height="140"
          image={imageUrl}
          alt="Weather Condition"
        />
        <CardContent>
          <Typography gutterBottom variant="h5" component="div">
            
            <h1 className="capitalize">{info.City}<p className="text-sm"> Weather Details</p></h1>
            <hr className="border-2 border-gray-600"></hr>
          </Typography>
          <Typography
            className="text-center flex justify-center"
            variant="body2"
            sx={{ color: "text.secondary" }}
          >
            Feels Like = {info.feels_Like}&deg;C
            <br />
            Humidity = {info.humidity}%
            <br />
            Temperature = {info.temp}&deg;C
            <br />
            Min Temperature = {info.min_temp}&deg;C
            <br />
            Max Temperature = {info.max_temp}&deg;C
          </Typography>
        </CardContent>
      </CardActionArea>
    </Card>
  );
}
