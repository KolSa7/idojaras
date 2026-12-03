import './style.css'
import 'bootstrap/dist/css/bootstrap.min.css'
import { FetchWeather } from './fetch'

let forecast=[];
await FetchWeather(forecast);

const h1=document.getElementsByTagName('h1')[0];
h1.textContent=`${forecast.length} napos előrejelzés`

forecast.forEach(element => {
  const row=document.createElement('div');
  row.classList.add('row');
  
  const weather=document.createElement('div');
  weather.classList.add('col-sm-4');
  row.appendChild(weather);
  
  const temp=document.createElement('div');
  temp.classList.add('col-sm-4');
  row.appendChild(temp);
  
  const wind=document.createElement('div');
  wind.classList.add('col-sm-4');
  row.appendChild(wind);

});
