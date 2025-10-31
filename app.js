function applyFade(el) {
  if (!el) return;
  el.classList.remove("fade-in");
  void el.offsetWidth;
  el.classList.add("fade-in");
}

async function getDogImage() {
  try {
    const response = await fetch("https://dog.ceo/api/breeds/image/random");
    const data = await response.json();

    const DogImgContainer = document.getElementById("dog-output");
    DogImgContainer.innerHTML = `<img src="${data.message}" alt="Random Dog Image" />`;
    applyFade(DogImgContainer);
  } catch (error) {
    console.error(("Error fetching dog image:", error));
  }
}

async function getCatImage() {
  try {
    const response = await fetch("https://api.thecatapi.com/v1/images/search");
    const data = await response.json();

    const catImgContainer = document.getElementById("cat-output");
      catImgContainer.innerHTML = `<img src="${data[0].url}" alt="Random Cat Image" />`;
        applyFade(catImgContainer);
  } catch (error) {
    console.error("Error fetching cat image:", error);
  }
}

async function getWeather() {
  try {
    const response = await fetch(
      "https://api.open-meteo.com/v1/forecast?latitude=40.71&longitude=74.01&hourly=temperature_2m&current=temperature_2m,wind_speed_10m,weather_code&wind_speed_unit=mph&temperature_unit=fahrenheit&precipitation_unit=inch"
    );
    const data = await response.json();

      const weatherContainer = document.getElementById("weather-output");
      applyFade(weatherContainer);
    
      weatherContainer.innerHTML = `
            <h3>New York City</h3>
            <p>Time: ${data.current.time}</p>
            <p>Temperature: ${data.current.temperature_2m}°F</p>
            <p>Wind Speed: ${data.current.wind_speed_10m} mph/h</p>
            <p>Weather Code: ${data.current.weather_code}</p>
        `;
  } catch (error) {
    console.error("Error fetching weather data:", error);
  }
}

async function getJoke() {
  try {
    const response = await fetch("https://icanhazdadjoke.com/", {
      headers: {
        Accept: `application/json`,
      },
    });
    const data = await response.json();

    const jokeContainer = document.getElementById("joke-output");
      jokeContainer.innerHTML = `<p>${data.joke}</p>`;
        applyFade(jokeContainer);
  } catch (error) {
    console.error("Error fetching joke:", error);
  }
}

async function getExchangeRates() {
  try {
    const response = await fetch(
      "https://api.exchangerate-api.com/v4/latest/USD"
    );
    const data = await response.json();

      const ratesContainer = document.getElementById("currency-output");
      applyFade(ratesContainer);
    ratesContainer.innerHTML = `
            <p>USD to EUR: ${data.rates.EUR}</p>
            <p>USD to GBP: ${data.rates.GBP}</p>
            <p>USD to JPY: ${data.rates.JPY}</p>
            <p>USD to CNY: ${data.rates.CNY}</p>
            <p>USD to NZD: ${data.rates.NZD}</p>
            <p>USD to MXN: ${data.rates.MXN}</p>
        `;
  } catch (error) {
    console.error("Error fetching exchange rates:", error);
  }
}

async function getMovies() {
    const output = document.getElementById("movies-output");
    output.innerHTML = "<p>Loading...</p>";
    const apiKey = "d764009430860ad5651777fc15a3d5e6";
    try {
        const response = await fetch(`https://api.themoviedb.org/3/trending/movie/week?api_key=${apiKey}`);
        if (!response.ok) {
            throw new Error("Failed to fetch movies");
        }   
        const data = await response.json();
        const randomIndex = Math.floor(Math.random() * data.results.length);
        const movie = data.results[randomIndex];
        output.innerHTML = `
        <p><strong>Title:</strong> ${movie.title}</p>
        <p><strong>Release Date:</strong> ${movie.release_date}</p>
        <p><strong>Overview:</strong> ${movie.overview}</p>
        <p><strong>Rating:</strong> ${movie.vote_average} / 10</p>
        `;
        applyFade(output);
    } catch (error) {
        console.error(error);
        output.innerHTML = `<p style="color:red;">${error.message}</p>`;
        applyFade(output);
    }
}

async function getGitHubUser() {
  const username = document.getElementById("github-username").value;
  const output = document.getElementById("github-output");

  if (!username) {
    output.innerHTML = "<p>Please enter a username!</p>";
    return;
  }

  try {
    const response = await fetch(`https://api.github.com/users/${username}`);

    if (!response.ok) {
        throw new Error("User not found");
    }

    const user = await response.json();

    output.innerHTML = `
        <p>Username: ${user.login}</p>
        <p>Profile: <a style="color: black;"href="${user.html_url}" target="_blank">${user.html_url}</a></p>
        `;
        applyFade(output);
    } catch (error) {
        output.innerHTML = `<p style="color:red;">${error.message}</p>`;
    }
    }

async function getPublicApiInfo() {
    const output = document.getElementById("publicapi-output");
    if (!output) return;
    output.innerHTML = "<p>Loading...</p>";
    try {

        let response = await fetch("https://api.publicapis.org/entries");
        if (!response.ok) {
            const proxied = `https://api.allorigins.win/raw?url=${encodeURIComponent("https://api.publicapis.org/entries")}`;
            response = await fetch(proxied);
            if (!response.ok) throw new Error(`Failed to fetch API data (status ${response.status})`);
        }

        const contentType = response.headers.get("content-type") || "";
        let data;
        if (contentType.includes("application/json")) {
            data = await response.json();
        } else {
            const text = await response.text();
            data = JSON.parse(text);
        }

        if (!data || !Array.isArray(data.entries) || data.entries.length === 0) {
            throw new Error("No API entries found");
        }

        const randomIndex = Math.floor(Math.random() * data.entries.length);
        const api = data.entries[randomIndex];

        output.innerHTML = `
        <p><strong>Name:</strong> ${api.API}</p>
        <p><strong>Category:</strong> ${api.Category}</p>
        <p><strong>Link:</strong> <a href="${api.Link}" target="_blank" rel="noopener noreferrer">${api.Link}</a></p>
        `;
        applyFade(output);
    } catch (error) {
        console.error(error);
        output.innerHTML = `<p style="color:red;">${error.message}</p>`;
        applyFade(output);
    }
}

