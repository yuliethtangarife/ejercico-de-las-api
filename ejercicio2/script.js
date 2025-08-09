document.getElementById("searchBtn").addEventListener("click", buscarClima);

function buscarClima() {
  const ciudad = document.getElementById("cityInput").value.trim();
  const apiKey = "a0184ed1756805367ad4a7f3c508b268"; 
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${ciudad}&appid=${apiKey}&units=metric&lang=es`;

  if (ciudad === "") {
    alert("Por favor, escribe una ciudad");
    return;
  }

  fetch(url)
    .then(response => {
      if (!response.ok) throw new Error("Ciudad no encontrada");
      return response.json();
    })
    .then(data => {
      document.getElementById("result").innerHTML = `
        <p><strong>Ciudad:</strong> ${data.name}</p>
        <p><strong>Temperatura:</strong> ${data.main.temp}°C</p>
        <p><strong>Clima:</strong> ${data.weather[0].description}</p>
      `;
    })
    .catch(error => {
      document.getElementById("result").innerHTML = `<p style="color:red;">${error.message}</p>`;
    });
}
