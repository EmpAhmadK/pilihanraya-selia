// Shared by the "add election" and "edit election" forms.
(function () {
  const container = document.getElementById('seat-rows');
  if (!container) return;

  function isBlank(row) {
    return Array.from(row.querySelectorAll('input')).every(function (i) { return !i.value.trim(); });
  }

  function addSeatRow(kod, nama, qid) {
    const row = document.createElement('div');
    row.className = 'seat-row';
    row.innerHTML =
      '<input type="text" name="seat_kod" placeholder="Kod">' +
      '<input type="text" name="seat_nama" placeholder="Nama kawasan">' +
      '<input type="text" name="seat_qid" placeholder="QID">' +
      '<button type="button" class="btn btn-ghost remove-seat" title="Buang kerusi ini">&times;</button>';
    const inputs = row.querySelectorAll('input');
    inputs[0].value = kod || '';
    inputs[1].value = nama || '';
    inputs[2].value = qid || '';
    container.appendChild(row);
  }

  container.addEventListener('click', function (e) {
    if (e.target.classList.contains('remove-seat')) {
      e.target.closest('.seat-row').remove();
    }
  });

  document.getElementById('add-seat-row').addEventListener('click', function () {
    addSeatRow('', '', '');
  });

  document.getElementById('import-seats').addEventListener('click', function () {
    const box = document.getElementById('seat-import');
    let count = 0;
    box.value.split(/\r?\n/).forEach(function (line) {
      const p = line.split(';').map(function (x) { return x.trim(); });
      if (p.length >= 3 && p[0] && p[2]) {
        container.querySelectorAll('.seat-row').forEach(function (r) { if (isBlank(r)) r.remove(); });
        addSeatRow(p[0], p[1], p[2]);
        count++;
      }
    });
    box.value = '';
    document.getElementById('import-msg').textContent = count
      ? count + ' kerusi diimport. Semak senarai di bawah sebelum menyimpan.'
      : 'Tiada baris sah dijumpai. Gunakan format Kod;Nama;QID;';
  });
})();
