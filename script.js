async function getForecast(){
    try {
        const response = await fetch(
            `https://api.weather.gov/gridpoints/LSX/100,86/forecast/hourly`
        )
        // Await the response, parse the JSON, and store the data
        const data = await response.json()
        console.log(data)
        // Store the periods from the data
        const periods = data.properties.periods
        // Create the weather cards on the web page
        createWeatherCards(periods)
    } catch (error){
        console.error(`%c${error.message}`, "color: red");
    }
}
getForecast()
// Populate web page with weather information cards
function createWeatherCards(periods) {

    const cardContainer = document.getElementById("card-container")

    var index = 0
    periods.forEach((element) => {
        if (index < 24) {
            index += 1
            // Create elements
            const h1 = document.createElement("h1")
            const div = document.createElement("div")
            const h2  = document.createElement("h2")
            const img = document.createElement("img")
            const p   = document.createElement("p")
            const p2   = document.createElement("p")

            const icon = element.icon.replace("medium", "large")

            div.setAttribute("class", "card")

            img.setAttribute("src", icon)
            img.setAttribute("alt", element.shortForecast)

            var time = new Date(element.startTime).toLocaleString("en-US", {timeZone: "America/Chicago"}).split(",")[1].split(":")
            console.log(time[0] + " " + time[2].split(" ")[1])
            h1.textContent = time[0] + " " + time[2].split(" ")[1]
            h2.textContent = element.temperature+"°F"
            p.textContent  = element.shortForecast
            p2.textContent = element.windSpeed + " " + element.windDirection
            
            div.appendChild(h1)
            div.appendChild(img)
            div.appendChild(h2)
            div.appendChild(p)
            div.appendChild(p2)
            
            cardContainer.appendChild(div)
        }
    })
}