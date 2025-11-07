(function () {
  const TOTAL_SESSIONS = 6;

  function updateRow(row) {
    
    const presents = Array.from(row.querySelectorAll('input.present'));
    const parts = Array.from(row.querySelectorAll('input.part'));

    const presentCount = presents.reduce((s, cb) => s + (cb.checked ? 1 : 0), 0);
    const partCount = parts.reduce((s, cb) => s + (cb.checked ? 1 : 0), 0);
    const absences = TOTAL_SESSIONS - presentCount;

 
    const absCell = row.querySelector('.absences');
    const partsCell = row.querySelector('.parts');
    const msgCell = row.querySelector('.message');

    absCell.textContent = absences + (absences === 1 ? ' Abs' : ' Abs');
    partsCell.textContent = partCount + (partCount === 1 ? ' Par' : ' Par');

    
    row.classList.remove('status-good', 'status-warn', 'status-bad');
    if (absences < 3) row.classList.add('status-good');
    else if (absences <= 4) row.classList.add('status-warn');
    else row.classList.add('status-bad');

    
    let baseMsg = '';
    if (absences >= 5) {
      baseMsg = 'Excluded – too many absences – You need to participate more';
    } else if (absences >= 3) {
      baseMsg = 'Warning – attendance low – You need to participate more';
    } else {
      baseMsg = 'Good attendance – Excellent participation';
    }

   
    if (partCount <= 1 && absences < 5) {
    
      if (absences < 3) baseMsg = 'Good attendance – Participation low. You should participate more';
      else baseMsg = baseMsg + ' – Participation low';
    }

    msgCell.textContent = baseMsg;
  }

  function updateAll() {
    const rows = document.querySelectorAll('#attendanceTable tbody tr');
    rows.forEach(updateRow);
  }

  document.querySelectorAll('#attendanceTable input.present, #attendanceTable input.part')
    .forEach(input => input.addEventListener('change', updateAll));

  updateAll();
})();