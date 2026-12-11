import { formatTime } from './clock.js';
const clock = document.getElementById('clock');
function updateClock() {
  clock.textContent = formatTime(new Date());
}
updateClock();
setInterval(updateClock, 1000);
