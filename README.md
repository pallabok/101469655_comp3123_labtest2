# Weather App - COMP 3123 Lab Test 2

**Name:** Carrie Arevalo

**Student ID:** 101469655

**Live app:** https://101469655-comp3123-labtest2.vercel.app

## About the Project
For this lab test I made a weather app in React. You can type in any city and it shows the current weather for it. It shows the temperature, the weather description, an icon, and other stuff like humidity, wind, air pressure, and sunrise and sunset.

I wanted it to look cute so I went with a plaid background with pink and sage green colours. The background also changes colour a little depending on the weather. For example it gets a yellow tint when it's clear, blue when it's raining, and grey when it's cloudy.

## API I Used
I used the OpenWeatherMap Current Weather API:

`https://api.openweathermap.org/data/2.5/weather?q={city}&appid={API key}&units=metric`

I added `units=metric` so the temperature shows in Celsius. The weather icons are from OpenWeatherMap too:

`https://openweathermap.org/img/wn/{icon}@2x.png`

## What I Used
- React with Vite
- axios to call the API
- RxJS, where I used `from()` to turn the axios request into an observable and then subscribed to it
- useState and useEffect
- Props to pass data between components

## Components
- **App.jsx** is the main component. It has the state for the city, the weather data, loading and errors. The useEffect runs when the page first loads (Toronto is the default) and again every time a new city is searched.
- **SearchBar.jsx** is the search box. When you click Search it sends the city name back up to App using a prop.
- **WeatherCard.jsx** shows the day, date, city, weather icon, temperature and description.
- **WeatherDetails.jsx** shows the rest of the info like feels like, max and min temp, humidity, wind, air pressure, visibility, clouds, sunrise and sunset.

## How to Run It
1. Clone the repo
2. Run `npm install`
3. Make a `.env.local` file in the main folder and put `VITE_WEATHER_KEY=your_api_key` in it
4. Run `npm run dev`
5. Open `http://localhost:5173`

## Screenshots

### Home page (Toronto)
This is what shows when the app first loads. Toronto is the default city.

![Home](screenshots/home.png)

### Searching Cebu City (rain)
I searched Cebu City and it's raining there, so the background has a blue tint and the icon shows rain.

![Search 1](screenshots/search1.png)

### Searching Melbourne (clear sky)
I searched Melbourne and the sky is clear, so the background has a yellow tint.

![Search 2](screenshots/search2.png)

### Error message when the city doesn't exist
If you search a city that doesn't exist, it shows "City not found. Please try again." instead of crashing.

![Error](screenshots/error.png)

### App hosted on Vercel
This is the app running live on Vercel.

![Vercel](screenshots/vercel.png)

## Notes
- The API key is in a `.env.local` file so it doesn't get pushed to GitHub. I added it on Vercel as an environment variable instead.
- The API gives wind in m/s so I changed it to km/h by multiplying by 3.6.
- Sunrise and sunset show in the city's own time by using the `timezone` value from the API.
- If you search a city that doesn't exist, it shows an error message instead of crashing.