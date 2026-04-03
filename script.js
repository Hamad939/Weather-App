const btn = document.getElementById("btn");
const search = document.getElementById("search");
const apiKey = "965ea444a866e29a89836599c3552260";
const weather = document.getElementById("weather");
const city = "peshawar";
async function getData(search) {
  weather.innerHTML = "";
  try {
    const result = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${search.value}&appid=${apiKey}&units=metric`,
    );
    const data = await result.json();
    const card = document.createElement("div");
    card.classList = "card";
    //First div//
    let div1 = document.createElement("div");
    let icon = data.weather[0].icon;
    const img = document.createElement("img");
    img.src = `https://openweathermap.org/img/wn/${icon}@2x.png`;
    const heading = document.createElement("h1");
    heading.innerText = `${data.main.temp.toFixed(0)}°c`;

    // Second div//
    const div2 = document.createElement("div");
    const para1 = document.createElement("p");
    para1.innerText = `City:${data.name}`;
    const para2 = document.createElement("p");
    para2.innerText = `Max-Temperature: ${data.main.temp_max.toFixed(0)}°c `;
    const para3 = document.createElement("p");
    para3.innerText = `Min-Temperature: ${data.main.temp_min.toFixed(0)}°c`;
    let windSpeed = (data.wind.speed / 1000) * 3600;
    const para4 = document.createElement("p");
    para4.innerText = `Wind:${windSpeed.toFixed(2)}km/h `;
    div1.appendChild(img);
    div1.appendChild(heading);
    div2.appendChild(para1);
    div2.appendChild(para2);
    div2.appendChild(para3);
    div2.appendChild(para4);
    card.appendChild(div1);
    card.appendChild(div2);
    weather.appendChild(card);
  } catch (e) {
    console.log(e);
  }
}
btn.addEventListener("click", async () => {
  await getData(search);
  weather.scrollIntoView({ behavior: "smooth" });
});
