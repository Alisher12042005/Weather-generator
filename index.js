// API - It's a set of json or xml data which is on another server
// http://api.weatherapi.com/v1/current.json?key=cc0dd2cf8a3d40b1899160142250208&q=Delhi&aqi=no

const tempfield = document.querySelector('.temp p');
const timelocfield = document.querySelector('.time_location p');
const datafield = document.querySelector('.time_location span');
const condfield = document.querySelector('.condition p');
const searchfield = document.querySelector('.search_area');
const searchbutton = document.querySelector('.Search_button');
const form = document.querySelector('.form');

form.addEventListener('submit', searchforlocation);

let place = 'delhi';

const fetchResults = async (targetLocation) => {
  try {
    let url = `http://api.weatherapi.com/v1/current.json?key=cc0dd2cf8a3d40b1899160142250208&q=${targetLocation}&aqi=no`;
    const result = await fetch(url);
    const data = await result.json();
    console.log(data);

    let locationname = data.location.name;
    let locationtemp = data.current.temp_c;
    let location_time = data.location.localtime;
    let condition = data.current.condition.text;

    tempfield.textContent = locationtemp + "°C";
    timelocfield.textContent = locationname;
    datafield.textContent = location_time;
    condfield.textContent = condition;
  } catch (error) {
    alert("City not found or API error.");
    console.error(error);
  }

  updatedetails(locationtemp,locationname,location_time,condition)
};

function updatedetails(locationtemp,locationname,location_time,condition) {
    tempfield.innerText = locationtemp;
    timelocfield.innerText = locationname;
    timelocfield.innerText = location_time;
    condfield.innerText = condition;
}

function searchforlocation(e) {
  e.preventDefault();
  const target = searchfield.value;
  fetchResults(target);
}

fetchResults(place);
