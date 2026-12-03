export async function FetchWeather(outArray){
  const response=await fetch('public/forecast.json');
  const forecast=await response.json();
  forecast.forEach(element => {
    outArray.push({temperature:element.temperature, weather: element.weather, wind:element.wind})
  });
}
