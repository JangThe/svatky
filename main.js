import { fetchNextHoliday } from './api.js';
import { calculateTimeLeft, renderCountdown } from './countdown.js';
import { showLoading, showHoliday, showError, setActiveButton } from './ui.js';

let countdownInterval = null;
let holidayDate = null;

async function selectCountry(code, btn) {
  setActiveButton(btn);
  showLoading();

  if (countdownInterval) clearInterval(countdownInterval);

  try {
    const holiday = await fetchNextHoliday(code);
    holidayDate = new Date(holiday.date + 'T00:00:00');
    showHoliday(holiday, holidayDate);

    renderCountdown(calculateTimeLeft(holidayDate));
    countdownInterval = setInterval(() => {
      renderCountdown(calculateTimeLeft(holidayDate));
    }, 1000);
  } catch (e) {
    showError();
  }
}


window.selectCountry = selectCountry;


selectCountry('CZ', document.querySelector('.btn-country'));