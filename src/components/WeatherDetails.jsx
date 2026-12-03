function WeatherDetails({ weather }) {
    const sunrise = new Date(weather.sys.sunrise * 1000).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    const sunset = new Date(weather.sys.sunset * 1000).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

    const details = [
        { label: "Feels Like", value: `${Math.round(weather.main.feels_like)} °C` },
        { label: "Max Temp", value: `${Math.round(weather.main.temp_max)} °C` },
        { label: "Min Temp", value: `${Math.round(weather.main.temp_min)} °C` },
        { label: "Humidity", value: `${weather.main.humidity} %` },
        { label: "Wind", value: `${Math.round(weather.wind.speed * 3.6)} km/h` },
        { label: "Air Pressure", value: `${weather.main.pressure} hPa` },
        { label: "Visibility", value: `${weather.visibility / 1000} km` },
        { label: "Clouds", value: `${weather.clouds.all} %` },
        { label: "Sunrise", value: sunrise },
        { label: "Sunset", value: sunset },
    ];

    return (
        <div className="details">
            {details.map((item) => (
                <div className="row" key={item.label}>
                    <span>{item.label}</span>
                    <span>{item.value}</span>
                </div>
            ))}
        </div>
    );
}

export default WeatherDetails;