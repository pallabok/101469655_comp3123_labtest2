function WeatherCard({ weather }) {
    const today = new Date();
    const day = today.toLocaleDateString("en-US", { weekday: "long" });
    const date = today.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
    const icon = weather.weather[0].icon;

    return (
        <div className="card">
            <h2>{day}</h2>
            <p>{date}</p>
            <p>{weather.name}, {weather.sys.country}</p>
            <img
                src={`https://openweathermap.org/img/wn/${icon}@2x.png`}
                alt={weather.weather[0].description}
            />
            <h3 className="temp">{Math.round(weather.main.temp)}°C</h3>
            <p className="desc">{weather.weather[0].description}</p>
        </div>
    );
}

export default WeatherCard;