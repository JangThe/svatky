export function showLoading() {
  document.getElementById('holidayName').textContent = 'Načítám...';
  document.getElementById('holidayDate').textContent = '';
  document.getElementById('errorMsg').style.display = 'none';
}

export function showHoliday(holiday, holidayDate) {
  document.getElementById('holidayName').textContent = holiday.localName;
  document.getElementById('holidayDate').textContent = holidayDate.toLocaleDateString('cs-CZ', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
  });
}

export function showError() {
  document.getElementById('holidayName').textContent = 'Chyba';
  document.getElementById('errorMsg').style.display = 'block';
}

export function setActiveButton(btn) {
  document.querySelectorAll('.btn-country').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
}