export function initWeather() {
  const api = 'eae606ca7963be6ab88a7cffd1f7b097';
  const input = document.getElementById('city');
  const containerOfweather = document.getElementsByClassName('containerOfweather')[0];
  const heroOfweather = document.getElementsByClassName('heroOfweather')[0];
  const form = document.getElementById('form');
  const cityName = document.getElementById('cityName');

  if (!form || !input) return;

  form.addEventListener('submit', getTheCityName);

  async function getTheCityName(event) {
    event.preventDefault();
    const city = input.value.trim();

    document.querySelectorAll('.Error').forEach(e => e.remove());

    if (!city) {
      if (heroOfweather) heroOfweather.style.display = 'none';
      if (cityName) cityName.style.textContent = 'Weather';
      const err = document.createElement('div');
      err.classList.add('Error');
      err.textContent = '⚠️ Please enter a city name!';
      containerOfweather && containerOfweather.appendChild(err);
      requestAnimationFrame(() => err.classList.add('show'));

      setTimeout(() => {
        err.classList.add('hide');
        setTimeout(() => err.remove(), 500);
      }, 3000);
    } else {
      if (heroOfweather) heroOfweather.style.display = 'grid';
      if (cityName) cityName.style.display = 'flex';
      const data = await getWeatherInfo(city);
      if (data) showweatherdata(data);
      input.value = '';
    }
  }

  async function getWeatherInfo(city) {
    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${api}&units=metric`
      );

      if (!response.ok) throw new Error('City not found');

      const data = await response.json();
      return data;
    } catch (error) {
      document.querySelectorAll('.Error').forEach(e => e.remove());
      if (heroOfweather) heroOfweather.style.display = 'none';
      if (cityName) cityName.style.display = 'none';
      const err = document.createElement('div');
      err.classList.add('Error');
      err.textContent = '❌ City not found. Please try again!';
      containerOfweather && containerOfweather.appendChild(err);
      requestAnimationFrame(() => err.classList.add('show'));

      setTimeout(() => {
        err.classList.add('hide');
        setTimeout(() => err.remove(), 500);
      }, 3000);

      return null;
    }
  }

  function showweatherdata(data) {
    const TempMes = document.getElementById('TempMes');
    const HumidityMes = document.getElementById('HumidityMes');
    const WindSpeedMes = document.getElementById('WindSpeedMes');
    if (TempMes) TempMes.innerText = `${data.main.temp}°C`;
    if (HumidityMes) HumidityMes.innerText = `${data.main.humidity}%`;
    if (WindSpeedMes) WindSpeedMes.innerText = `${data.wind.speed} km/h`;
    if (cityName) cityName.innerText = `${data.name}`;
  }
}
