const request = require("request");
const prompt = require("prompt-sync")();

const country = prompt("Enter country name: ");

const url = `https://api.weatherapi.com/v1/current.json?key=7f97e74ef23b418c97a155211230503&q=${country}`;
request({ url, json: true }, (error, response) => {

    if (error) {
        console.log("Network Error");
    }
    else if (response.body.error) {
        console.log(response.body.error.message);
    }
    else {

        console.log("Country :", response.body.location.name);
        console.log("Temperature :", response.body.current.temp_c + " °C");
        console.log("Latitude :", response.body.location.lat);
        console.log("Longitude :", response.body.location.lon);

    }

}); ]دا كدا مطابق لمتطلبات التاسك