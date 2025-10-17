let data = [];
let filteredData = [];
let columns = [];
let nameColumn = '';
let dateColumn = '';

const fileInput = document.getElementById('fileInput');
const uploadLabel = document.getElementById('uploadLabel');
const columnsContainer = document.getElementById('columnsContainer');
const dateSelect = document.getElementById('dateColumn');
const nameSelect = document.getElementById('nameColumn');
const filtersContainer = document.getElementById('filtersContainer');
const resultsContainer = document.getElementById('resultsContainer');
const resultsTitle = document.getElementById('resultsTitle');
const resultsTableBody = document.querySelector('#resultsTable tbody');

fileInput.addEventListener('change', handleFileUpload);
document.getElementById('filterBtn').addEventListener('click', filterBirthdays);
document.getElementById('clearBtn').addEventListener('click', clearFilter);

async function handleFileUpload(e) {
  const file = e.target.files[0];
  if (!file) return;
  uploadLabel.textContent = `📄 ${file.name}`;
  const ext = file.name.split('.').pop().toLowerCase();

  if (ext === 'csv') {
    const text = await file.text();

    // Corrige caracteres com encoding incorreto
    const utf8Text = new TextDecoder('utf-8').decode(
      new TextEncoder().encode(text)
    );

    Papa.parse(utf8Text, {
      header: true,
      skipEmptyLines: true,
      complete: (res) => processData(res.data, Object.keys(res.data[0] || {}))
    });

  } else if (['xlsx', 'xls'].includes(ext)) {
    const buffer = await file.arrayBuffer();
    const workbook = XLSX.read(buffer);
    const sheet = workbook.Sheets[workbook.SheetNames[0]];
    const jsonData = XLSX.utils.sheet_to_json(sheet);
    processData(jsonData, Object.keys(jsonData[0] || {}));
  }
}

function processData(json, cols) {
  data = json;
  columns = cols;

  dateColumn = cols.find(c => c.toLowerCase().includes('data')) || cols[0];
  nameColumn = cols.find(c => c.toLowerCase().includes('nome')) || cols[0];

  renderSelectOptions(dateSelect, cols, dateColumn);
  renderSelectOptions(nameSelect, cols, nameColumn);

  columnsContainer.classList.remove('hidden');
  filtersContainer.classList.remove('hidden');
}

function renderSelectOptions(select, cols, selected) {
  select.innerHTML = '';
  cols.forEach(col => {
    const opt = document.createElement('option');
    opt.value = col;
    opt.textContent = col;
    if (col === selected) opt.selected = true;
    select.appendChild(opt);
  });
}

function parseDate(dateStr) {
  if (!dateStr) return null;
  const str = String(dateStr).trim();
  const date = new Date(str);
  if (!isNaN(date.getTime())) return date;
  const match = str.match(/(\d{1,2})\/(\d{1,2})\/(\d{4})/);
  if (match) return new Date(match[3], match[2] - 1, match[1]);
  return null;
}

function filterBirthdays() {
  const month = parseInt(document.getElementById('monthSelect').value);
  const start = parseInt(document.getElementById('startDay').value);
  const end = parseInt(document.getElementById('endDay').value);
  dateColumn = dateSelect.value;
  nameColumn = nameSelect.value;

  if (!month || !start || !end) {
    alert('Preencha mês e dias!');
    return;
  }

  filteredData = data.filter(row => {
    const date = parseDate(row[dateColumn]);
    if (!date) return false;
    const m = date.getMonth() + 1;
    const d = date.getDate();
    return m === month && d >= start && d <= end;
  });

  showResults();
}

function clearFilter() {
  filteredData = [];
  resultsContainer.classList.add('hidden');
}

function showResults() {
  resultsTableBody.innerHTML = '';
  resultsTitle.textContent = `Aniversariantes Encontrados (${filteredData.length})`;

  if (filteredData.length === 0) {
    resultsTitle.textContent = 'Nenhum aniversário encontrado.';
  }

  filteredData.forEach(row => {
    const tr = document.createElement('tr');
    const tdNome = document.createElement('td');
    const tdData = document.createElement('td');
    tdNome.textContent = row[nameColumn];
    const date = parseDate(row[dateColumn]);
    tdData.textContent = date ? date.toLocaleDateString('pt-BR') : row[dateColumn];
    tr.appendChild(tdNome);
    tr.appendChild(tdData);
    resultsTableBody.appendChild(tr);
  });

  resultsContainer.classList.remove('hidden');
}
