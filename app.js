





async function checkweather(city) {
    const apiKey = "de124c500df545ed8ed258375e15011d";
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;

    const response = await fetch(url);
    const data = await response.json();

    if(data.code = )
}
