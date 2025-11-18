// Main entry module: import modular code and init on DOMContentLoaded
import { initTabs } from './modules/tabs.js';
import { initClock } from './modules/clock.js';
import { initWeather } from './modules/weather.js';
import { initTodo } from './modules/todo.js';

window.addEventListener('DOMContentLoaded', () => {
  initTabs();
  initClock();
  initWeather();
  initTodo();
});