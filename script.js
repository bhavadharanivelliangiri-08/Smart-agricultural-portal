
// Smart Agriculture - Crop Recommendation System

// Crop information for our demonstration dataset
const crops = [
    {
        name: "Rice",
        soils: ["clay", "loamy"],
        seasons: ["kharif", "rabi"],
        water: ["high"],
        advice: "Check irrigation facilities and local rice cultivation guidance."
    },
    {
        name: "Millets",
        soils: ["red", "sandy", "loamy"],
        seasons: ["kharif", "rabi", "summer"],
        water: ["low", "medium"],
        advice: "Consider locally suitable millet varieties and soil conditions."
    },
    {
        name: "Groundnut",
        soils: ["sandy", "red"],
        seasons: ["kharif", "rabi"],
        water: ["low", "medium"],
        advice: "Check local sowing seasons and drainage conditions."
    },
    {
        name: "Cotton",
        soils: ["black", "red"],
        seasons: ["kharif"],
        water: ["medium"],
        advice: "Check local cotton varieties and pest management guidance."
    },
    {
        name: "Maize",
        soils: ["loamy", "red", "black"],
        seasons: ["kharif", "rabi"],
        water: ["medium"],
        advice: "Check local variety recommendations and rainfall conditions."
    }
];

// Get HTML elements
const soilInput = document.getElementById("soil");
const seasonInput = document.getElementById("season");
const waterInput = document.getElementById("water");
const button = document.getElementById("recommendBtn");
const result = document.getElementById("result");

// When the farmer clicks the button
button.addEventListener("click", function () {

    const soil = soilInput.value;
    const season = seasonInput.value;
    const water = waterInput.value;

    // Check whether all fields are selected
    if (!soil || !season || !water) {
        result.innerHTML =
            "<p>Please select all three options.</p>";
        return;
    }

    // Compare the selected conditions with crop data
    const suggestions = crops.map(function (crop) {

        let score = 0;

        if (crop.soils.includes(soil)) {
            score++;
        }

        if (crop.seasons.includes(season)) {
            score++;
        }

        if (crop.water.includes(water)) {
            score++;
        }

        return {
            ...crop,
            score: score
        };

    });

    // Display crops matching at least two conditions
    const matchingCrops = suggestions
        .filter(function (crop) {
            return crop.score >= 2;
        })
        .sort(function (a, b) {
            return b.score - a.score;
        });

    // Display the results
    if (matchingCrops.length === 0) {

        result.innerHTML =
            "<p>No close matches found in our demo dataset. " +
            "Please consult a local agriculture expert.</p>";

        return;
    }

    result.innerHTML = "<h3>🌱 Suggested Crops</h3>";

    matchingCrops.forEach(function (crop) {

        result.innerHTML += `
            <div class="crop-result">

                <h3>🌾 ${crop.name}</h3>

                <p>
                    Matching conditions:
                    ${crop.score} out of 3
                </p>

                <p>${crop.advice}</p>

            </div>
        `;

    });

    result.innerHTML += `
        <p class="note">
            Educational demonstration only. These are rule-based
            matches, not validated agricultural recommendations.
            Confirm crop suitability with local agricultural experts
            before making cultivation decisions.
        </p>
    `;

});

let currentLanguage = "en";

function toggleLanguage() {

    currentLanguage =
        currentLanguage === "en" ? "ta" : "en";

    // Change all translated text elements
    const elements = document.querySelectorAll("[data-en]");

    elements.forEach(function(element) {

        element.textContent =
            element.getAttribute("data-" + currentLanguage);

    });

    // Update language button
    document.getElementById("languageBtn").textContent =
        currentLanguage === "en" ? "தமிழ்" : "English";
}

// ======================================
// SMART FARM - WEATHER DASHBOARD
// ======================================

// Weather API elements
const weatherForm = document.getElementById("weatherForm");

const cityInput = document.getElementById("cityInput");

const weatherStatus = document.getElementById("weatherStatus");

const weatherDisplay = document.getElementById("weatherDisplay");

const weatherSearchBtn = document.getElementById("weatherSearchBtn");


// Convert weather codes into descriptions and icons
function getWeatherInfo(code) {

    const weatherTypes = {
        0: ["Clear Sky", "☀️"],
        1: ["Mainly Clear", "🌤️"],
        2: ["Partly Cloudy", "⛅"],
        3: ["Overcast", "☁️"],
        45: ["Foggy", "🌫️"],
        48: ["Depositing Rime Fog", "🌫️"],
        51: ["Light Drizzle", "🌦️"],
        53: ["Moderate Drizzle", "🌦️"],
        55: ["Dense Drizzle", "🌧️"],
        61: ["Slight Rain", "🌦️"],
        63: ["Moderate Rain", "🌧️"],
        65: ["Heavy Rain", "🌧️"],
        71: ["Slight Snow", "🌨️"],
        73: ["Moderate Snow", "🌨️"],
        75: ["Heavy Snow", "❄️"],
        80: ["Rain Showers", "🌦️"],
        81: ["Moderate Showers", "🌧️"],
        82: ["Heavy Showers", "⛈️"],
        95: ["Thunderstorm", "⛈️"],
        96: ["Thunderstorm with Hail", "⛈️"],
        99: ["Severe Thunderstorm with Hail", "⛈️"]
    };

    return weatherTypes[code] || ["Unknown Weather", "🌤️"];
}


// Search for city coordinates
async function getCityCoordinates(city) {

    const url =
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`;

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error("Unable to search for this location.");
    }

    const data = await response.json();
   
async function getCityCoordinates(city) {

    const url =
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`;

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error("Unable to search for this location.");
    }

    const data = await response.json();

    if (!data.results || data.results.length === 0) {
        throw new Error("Location not found. Try another city name.");
    }

    return data.results[0];
}


document.getElementById("uvIndex").textContent =
    daily.uv_index_max?.[0] ?? "--";

document.getElementById("sunriseTime").textContent =
    daily.sunrise?.[0]
        ? new Date(daily.sunrise[0]).toLocaleTimeString(
            "en-IN",
            { hour: "2-digit", minute: "2-digit" }
          )
        : "--";

document.getElementById("sunsetTime").textContent =
    daily.sunset?.[0]
        ? new Date(daily.sunset[0]).toLocaleTimeString(
            "en-IN",
            { hour: "2-digit", minute: "2-digit" }
          )
        : "--";

document.getElementById("evapotranspiration").textContent =
    daily.et0_fao_evapotranspiration?.[0] != null
        ? daily.et0_fao_evapotranspiration[0] + " mm"
        : "--"; 

    if (!data.results || data.results.length === 0) {
        throw new Error("Location not found. Try another city name.");
    }

    return data.results[0];
}


// Get weather information
async function getWeather(latitude, longitude) {

    const forecastUrl =
    `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,precipitation_probability_max,uv_index_max,sunrise,sunset,et0_fao_evapotranspiration&timezone=auto&forecast_days=5`;

    const response = await fetch(forecastUrl);

    if (!response.ok) {
        throw new Error("Unable to retrieve weather information.");
    }

    return await response.json();
}


// Display current weather
function displayCurrentWeather(location, data) {

    const current = data.current;

    const weather = getWeatherInfo(current.weather_code);

    document.getElementById("weatherLocation").textContent =
        `${location.name}, ${location.admin1 || location.country || ""}`;

    document.getElementById("temperature").textContent =
        `${Math.round(current.temperature_2m)}°C`;

    document.getElementById("weatherDescription").textContent =
        weather[0];

    document.getElementById("weatherIcon").textContent =
        weather[1];

    document.getElementById("humidity").textContent =
        `${current.relative_humidity_2m}%`;

    document.getElementById("wind").textContent =
        `${current.wind_speed_10m} km/h`;

    document.getElementById("rainfall").textContent =
        `${current.precipitation} mm`;

    document.getElementById("feelsLike").textContent =
        `${Math.round(current.apparent_temperature)}°C`;

    weatherDisplay.hidden = false;
}


// Display five-day forecast
function displayForecast(data) {

    const daily = data.daily;

    const container =
        document.getElementById("forecastContainer");

    container.innerHTML = "";

    daily.time.forEach(function(date, index) {

        const weather =
            getWeatherInfo(daily.weather_code[index]);

        const day = new Date(date + "T00:00:00")
            .toLocaleDateString("en-IN", {
                weekday: "short"
            });

        const maxTemp =
            Math.round(daily.temperature_2m_max[index]);

        const minTemp =
            Math.round(daily.temperature_2m_min[index]);

        const rainProbability =
            daily.precipitation_probability_max[index];

        const rainChance =
            rainProbability === null
                ? "Not available"
                : `${rainProbability}%`;

        container.innerHTML += `

            <div class="forecast-card">

                <h4>${day}</h4>

                <div class="forecast-icon">
                    ${weather[1]}
                </div>

                <p>${weather[0]}</p>

                <p><strong>${maxTemp}°C</strong></p>

                <p>${minTemp}°C</p>

                <p>Rain chance: ${rainChance}</p>

            </div>

        `;

    });
}


// Generate basic farming advisory
function generateFarmingAdvice(data) {

    const current = data.current;
    const forecast = data.daily;

    const maxRainChance = Math.max(
        ...forecast.precipitation_probability_max
            .filter(value => value !== null)
    );

    let advice = [];

    if (maxRainChance >= 70) {

        advice.push(
            "High rainfall probability is forecast. Check drainage and monitor local rain updates before irrigation."
        );

    } else if (maxRainChance >= 40) {

        advice.push(
            "Rain is possible. Review the forecast before scheduling irrigation."
        );

    } else {

        advice.push(
            "Rainfall probability is relatively low in this forecast. Check soil moisture before irrigation."
        );

    }

    if (current.wind_speed_10m >= 30) {

        advice.push(
            "Wind speeds are elevated. Check local conditions before carrying out field spraying or other outdoor work."
        );

    }

    if (current.temperature_2m >= 35) {

        advice.push(
            "High temperatures are recorded. Monitor crop water needs and follow locally recommended heat-management practices."
        );

    }

    document.getElementById("farmingTip").textContent =
        advice.join(" ");

}


// Search button event
weatherForm.addEventListener("submit", async function(event) {

    event.preventDefault();

    const city = cityInput.value.trim();

    if (!city) {
        weatherStatus.textContent =
            "Please enter a city or district name.";
        return;
    }

    weatherSearchBtn.disabled = true;

    weatherStatus.textContent =
        "Fetching weather information...";

    weatherDisplay.hidden = true;

    try {

        // Step 1: Find location
        const location =
            await getCityCoordinates(city);

        // Step 2: Get weather
        const weatherData =
            await getWeather(
                location.latitude,
                location.longitude
            );

        // Step 3: Display weather
        displayCurrentWeather(location, weatherData);

        // Step 4: Display forecast
        displayForecast(weatherData);

        // Step 5: Display farming advice
        generateFarmingAdvice(weatherData);

        weatherStatus.textContent =
            "Weather information loaded successfully!";

        document.getElementById("weatherUpdated").textContent =
            "Weather observation time: " +
            weatherData.current.time +
            " (" + weatherData.timezone + ")";

    }

    catch(error) {

        weatherStatus.textContent = error.message;

        weatherDisplay.hidden = true;

    }

    finally {

        weatherSearchBtn.disabled = false;

    }

});
// WEATHER LANGUAGE SWITCH

const weatherLanguageBtn =
    document.getElementById("weatherLanguageBtn");

let weatherLanguage = "en";

const weatherTranslations = {
    en: {
        heading: "Weather Information Dashboard",
        description: "Check local weather conditions and plan your farming activities.",
        search: "Search Weather",
        humidity: "Humidity",
        wind: "Wind Speed",
        rain: "Current Rain",
        feels: "Feels Like",
        forecast: "5-Day Weather Forecast",
        advisory: "🌱 Farming Weather Advisory"
    },

    ta: {
        heading: "வானிலை தகவல் பலகை",
        description: "உள்ளூர் வானிலையை அறிந்து விவசாயப் பணிகளைத் திட்டமிடுங்கள்.",
        search: "வானிலையைத் தேடு",
        humidity: "ஈரப்பதம்",
        wind: "காற்றின் வேகம்",
        rain: "தற்போதைய மழை",
        feels: "உணரப்படும் வெப்பநிலை",
        forecast: "5 நாள் வானிலை முன்னறிவிப்பு",
        advisory: "🌱 விவசாய வானிலை ஆலோசனை"
    }
};

weatherLanguageBtn.addEventListener("click", function () {

    weatherLanguage = weatherLanguage === "en" ? "ta" : "en";

    const t = weatherTranslations[weatherLanguage];

    document.querySelector("#weather h2").textContent = t.heading;
    document.querySelector(".weather-description").textContent = t.description;

    document.getElementById("weatherSearchBtn").textContent = t.search;

    document.querySelectorAll(".weather-card p")[0].textContent = t.humidity;
    document.querySelectorAll(".weather-card p")[1].textContent = t.wind;
    document.querySelectorAll(".weather-card p")[2].textContent = t.rain;
    document.querySelectorAll(".weather-card p")[3].textContent = t.feels;

    document.querySelector(".forecast-section h3").textContent = t.forecast;
    document.querySelector(".farming-advice h3").textContent = t.advisory;

    weatherLanguageBtn.textContent =
        weatherLanguage === "en" ? "தமிழ்" : "English";

});
// ======================================
// CROP DISEASE AWARENESS SYSTEM
// ======================================

(() => {

    // 1. DISEASE INFORMATION DATABASE

    const diseases = [

        {
            crop: "rice",
            name: "Rice Blast",
            scientificName: "Magnaporthe oryzae",

            symptoms:
                "Diamond-shaped or spindle-shaped spots may appear on leaves. Lesions often have grey or whitish centres and darker borders.",

            prevention:
                "Use locally recommended resistant varieties, healthy certified seed, balanced fertilisation and field sanitation. Monitor crops regularly."
        },

        {
            crop: "rice",
            name: "Bacterial Leaf Blight",
            scientificName: "Xanthomonas oryzae pv. oryzae",

            symptoms:
                "Water-soaked areas may develop along leaf edges and turn yellow or straw-coloured. Leaves may dry as the disease progresses.",

            prevention:
                "Use healthy seed and recommended varieties, maintain field sanitation, and avoid moving contaminated plant material between fields."
        },

        {
            crop: "cotton",
            name: "Bacterial Blight",
            scientificName: "Xanthomonas citri pv. malvacearum",

            symptoms:
                "Angular leaf spots, dark lesions on stems and water-soaked areas may appear on affected plants.",

            prevention:
                "Use healthy seed, choose locally recommended resistant varieties, remove infected crop residues appropriately and follow crop rotation advice."
        },

        {
            crop: "cotton",
            name: "Alternaria Leaf Spot",
            scientificName: "Alternaria species",

            symptoms:
                "Brown circular or irregular leaf spots may develop, sometimes with concentric rings. Severely affected leaves may dry.",

            prevention:
                "Maintain field hygiene, use healthy planting material, avoid excessive leaf wetness and follow locally recommended crop management practices."
        },

        {
            crop: "groundnut",
            name: "Tikka Leaf Spot",
            scientificName: "Cercospora species",

            symptoms:
                "Small brown or dark spots appear on leaves. Spots may enlarge, and affected leaves can turn yellow and fall early.",

            prevention:
                "Use healthy seed, practise crop rotation, manage infected crop residues and select locally recommended varieties."
        },

        {
            crop: "groundnut",
            name: "Groundnut Rust",
            scientificName: "Puccinia arachidis",

            symptoms:
                "Small orange-brown powdery pustules may appear, mainly on the underside of leaves. Leaves may become yellow and dry.",

            prevention:
                "Monitor leaves regularly, use recommended varieties, manage crop residues and seek local agricultural guidance when symptoms appear."
        },

        {
            crop: "maize",
            name: "Turcicum Leaf Blight",
            scientificName: "Exserohilum turcicum",

            symptoms:
                "Long, cigar-shaped grey-green or brown lesions may develop on maize leaves.",

            prevention:
                "Use locally recommended resistant hybrids, practise crop rotation and manage infected crop residues."
        },

        {
            crop: "maize",
            name: "Downy Mildew",
            scientificName: "Peronosclerospora species",

            symptoms:
                "Leaves may show pale yellow stripes, and white downy growth may be visible on leaf surfaces under suitable conditions. Plants may become stunted.",

            prevention:
                "Use healthy certified seed and locally recommended resistant varieties. Follow local advice on field sanitation and disease management."
        }

    ];

    // 2. GET HTML ELEMENTS

    const searchInput =
        document.getElementById("diseaseSearch");

    const cropFilter =
        document.getElementById("cropFilter");

    const diseaseContainer =
        document.getElementById("diseaseContainer");

    const diseaseStatus =
        document.getElementById("diseaseStatus");


    // 3. DISPLAY DISEASE CARDS

    function displayDiseases(list) {

        diseaseContainer.innerHTML = "";

        if (list.length === 0) {

            diseaseContainer.innerHTML = `
                <div class="no-disease">
                    <h3>No matching disease found.</h3>
                    <p>Try another disease name or crop.</p>
                </div>
            `;

            diseaseStatus.textContent = "No matching results.";
            return;
        }

        diseaseStatus.textContent =
            `${list.length} disease(s) found.`;

        list.forEach(function(disease) {

            const card = document.createElement("article");

            card.className = "disease-card";

            // Crop name
            const cropName = document.createElement("span");

            cropName.className = "disease-crop";

            cropName.textContent =
                disease.crop.toUpperCase();

            // Disease name
            const title = document.createElement("h3");

            title.textContent = disease.name;

            // Scientific name
            const scientific = document.createElement("p");

            scientific.textContent =
                "Scientific name: " + disease.scientificName;

            // Symptoms heading
            const symptomsHeading = document.createElement("h4");

            symptomsHeading.textContent = "Symptoms";

            // Symptoms information
            const symptoms = document.createElement("p");

            symptoms.textContent = disease.symptoms;

            // Prevention heading
            const preventionHeading = document.createElement("h4");

            preventionHeading.textContent = "Prevention";

            // Prevention information
            const prevention = document.createElement("p");

            prevention.textContent = disease.prevention;

            // Add all elements to card
            card.append(
                cropName,
                title,
                scientific,
                symptomsHeading,
                symptoms,
                preventionHeading,
                prevention
            );

            diseaseContainer.appendChild(card);

        });

    }


    // 4. SEARCH AND FILTER FUNCTION

    function filterDiseases() {

        const searchText =
            searchInput.value.trim().toLowerCase();

        const selectedCrop =
            cropFilter.value;

        const filteredDiseases = diseases.filter(function(disease) {

            const matchesCrop =
                selectedCrop === "all" ||
                disease.crop === selectedCrop;

            const matchesSearch =
                disease.name.toLowerCase().includes(searchText) ||
                disease.crop.toLowerCase().includes(searchText) ||
                disease.scientificName.toLowerCase().includes(searchText);

            return matchesCrop && matchesSearch;

        });

        displayDiseases(filteredDiseases);

    }


    // 5. EVENT LISTENERS

    searchInput.addEventListener(
        "input",
        filterDiseases
    );

    cropFilter.addEventListener(
        "change",
        filterDiseases
    );


    // 6. SHOW ALL DISEASES WHEN PAGE LOADS

    displayDiseases(diseases);

})();
// MARKET PRICE TRACKER

(function () {

    const marketData = [

        {
            crop: "Rice",
            market: "Erode",
            price: 2450,
            unit: "quintal"
        },

        {
            crop: "Wheat",
            market: "Coimbatore",
            price: 2600,
            unit: "quintal"
        },

        {
            crop: "Groundnut",
            market: "Salem",
            price: 5800,
            unit: "quintal"
        },

        {
            crop: "Cotton",
            market: "Erode",
            price: 7200,
            unit: "quintal"
        },

        {
            crop: "Maize",
            market: "Coimbatore",
            price: 2200,
            unit: "quintal"
        },

        {
            crop: "Rice",
            market: "Salem",
            price: 2500,
            unit: "quintal"
        }

    ];

    const cropSelect =
        document.getElementById("marketCrop");

    const searchInput =
        document.getElementById("marketSearch");

    const searchButton =
        document.getElementById("marketSearchBtn");

    const results =
        document.getElementById("marketResults");

    if (!cropSelect || !searchInput ||
        !searchButton || !results) {
        return;
    }

    results.className = "market-results";

    function displayMarketPrices() {

        const selectedCrop = cropSelect.value;

        const searchText =
            searchInput.value.toLowerCase().trim();

        const filteredData = marketData.filter(item => {

            const cropMatch =
                selectedCrop === "all" ||
                item.crop === selectedCrop;

            const searchMatch =
                item.crop.toLowerCase().includes(searchText) ||
                item.market.toLowerCase().includes(searchText);

            return cropMatch && searchMatch;

        });

        results.replaceChildren();

        if (filteredData.length === 0) {

            const message = document.createElement("p");
            message.className = "market-empty";
            message.textContent = "No matching market found.";

            results.appendChild(message);
            return;
        }

        filteredData.forEach(item => {

            const card = document.createElement("div");
            card.className = "market-card";

            const cropName = document.createElement("h3");
            cropName.textContent = item.crop;

            const marketName = document.createElement("p");
            marketName.textContent = "Market: " + item.market;

            const price = document.createElement("p");
            price.className = "market-price";
            price.textContent =
                "₹" + item.price + " / " + item.unit;

            card.appendChild(cropName);
            card.appendChild(marketName);
            card.appendChild(price);

            results.appendChild(card);

        });

    }

    searchButton.addEventListener(
        "click",
        displayMarketPrices
    );

    cropSelect.addEventListener(
        "change",
        displayMarketPrices
    );

    searchInput.addEventListener(
        "input",
        displayMarketPrices
    );

    displayMarketPrices();

})();