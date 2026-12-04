const hotelData = {
  makkah: {
    "Makkah Ring 1": [
      ["InterContinental Dar Al Tawhid","0 m · 1 menit","Breakfast Only",true,"p05_1.jpg"],
      ["Al Safwah Orchid","120 m · 2 menit","Breakfast Only",true,"p05_2.jpg"],
      ["Fairmont Makkah Clock Royal Tower","100 m · 2 menit","Fullboard",true,"p05_3.jpg"],
      ["Mövenpick Hajar Tower","0 m · 1 menit","Fullboard",true,"p05_4.jpg"],
      ["Makkah Towers Hotel","50 m · 1 menit","—",true,"p05_5.jpg"],
      ["Swissôtel Makkah","100 m · 2 menit","Fullboard",true,"p05_6.jpg"]
    ],
    "Makkah Ring 2": [
      ["Jabal Omar Marriott","620 m · 10 menit","Breakfast Only",true,"p06_1.jpg"],
      ["Pullman ZamZam","±400 m · 5 menit","Breakfast Only",true,"p06_2.jpg"],
      ["Raffles Makkah Palace","350 m · 5 menit","Breakfast Only",true,"p06_3.jpg"],
      ["Al Marwa Rayhaan by Rotana","190 m · 3 menit","Fullboard",true,"p06_4.jpg"],
      ["Swissôtel Al Maqam","±300 m · 4 menit","Fullboard",true,"p06_5.jpg"],
      ["Al Ghufran Safwah","220 m · 3 menit","Breakfast",true,"p06_6.jpg"]
    ]
  },
  madinah: {
    "Madinah Ring 1": [
      ["Sofitel Shahd Al Madinah","0 m · 1 menit","Breakfast Only",false,"p07_1.jpg"],
      ["Madinah Hilton","±150 m · 2 menit","Breakfast Only",false,"p07_2.jpg"],
      ["The Biltmore Al Madinah","0 m · 1 menit","Breakfast Only",false,"p07_3.jpg"],
      ["The Biltmore Al Madinah","0 m · 1 menit","Fullboard",false,"p07_4.jpg"],
      ["Grand Millenium Al Harom","±100 m · 2 menit","Fullboard",false,"p07_5.jpg"]
    ],
    "Madinah Ring 2": [
      ["Maden Hotel Madinah","160 m · 2 menit","Breakfast Only",false,"p08_1.jpg"],
      ["Al Aqeeq Madinah","300 m · 3 menit","Fullboard",false,"p08_2.jpg"],
      ["Anwar Al Madinah Mövenpick","200 m · 3 menit","Fullboard",false,"p08_3.jpg"],
      ["Taiba Front Hotel","±400 m · 5 menit","Breakfast Only",false,"p08_4.jpg"],
      ["Makarem Burj Al Madinah","±300 m · 4 menit","Breakfast Only",false,"p08_5.jpg"]
    ]
  }
};
const transportData = [
  ["GMC Yukon","Kapasitas hingga 6 orang","vehicle_1.jpg"],
  ["Toyota Camry","Kapasitas 4 orang","vehicle_2.jpg"],
  ["Hyundai Staria","Kapasitas hingga 6 orang","vehicle_3.jpg"],
  ["Toyota Hiace","Kapasitas 6–12 orang","vehicle_4.jpg"],
  ["Bus","Kapasitas 10–45 orang","vehicle_5.jpg"]
];
let currentStep = 1;
const totalSteps = 5;
const form = document.getElementById('bookingForm');

function renderHotels(city, ring) {
  const target = document.getElementById(city + 'Hotels');
  const hotels = hotelData[city][ring];
  const name = city === 'makkah' ? 'makkahHotel' : 'madinahHotel';
  target.innerHTML = hotels.map((h, i) => `
    <label class="hotel-card">
      <input type="checkbox" name="${name}" value="${h[0]}${h[2] !== '—' ? ' ('+h[2]+')' : ''}">
      <img src="assets/hotels/${h[4]}" alt="Foto ${h[0]}" loading="lazy">
      <span class="hotel-card-copy"><strong>${h[0]}</strong>
      <span class="hotel-meta"><span>✦ ${h[1]}</span><span>Double · Triple · Quad · Suites</span></span>
      <span class="hotel-meal">◒ Rencana makan: ${h[2]}</span>
      ${h[3] ? '<span class="hotel-view">✧ View Ka’bah: Tersedia</span>' : ''}</span>
      <span class="hotel-select">✓</span>
    </label>`).join('');
  target.querySelectorAll('input').forEach(input => input.addEventListener('change', updateSummary));
  updateSummary();
}
function renderTransport() {
  document.getElementById('transportChoices').innerHTML = transportData.map(v => `
    <label class="vehicle-card">
      <input type="checkbox" name="transport" value="${v[0]}">
      <img src="assets/vehicles/${v[2]}" alt="${v[0]}" loading="lazy">
      <span class="vehicle-copy"><strong>${v[0]}</strong><small>${v[1]}</small><small>Perjalanan privat · Kenyamanan premium</small></span>
      <span class="vehicle-check">✓</span>
    </label>`).join('');
  document.querySelectorAll('[name="transport"]').forEach(x => x.addEventListener('change', updateSummary));
}
function selected(name) {
  const el = form.querySelector(`[name="${name}"]:checked`);
  return el ? el.value : 'Belum dipilih';
}
function selectedMany(name) {
  const items = [...form.querySelectorAll(`[name="${name}"]:checked`)].map(x => x.value);
  return items.length ? items : [];
}
function value(name) {
  const el = form.elements[name];
  return el && el.value ? el.value : '-';
}
function updateSummary() {
  const addons = [...form.querySelectorAll('[name="addon"]:checked')].map(x => x.value);
  const makkah = selectedMany('makkahHotel');
  const madinah = selectedMany('madinahHotel');
  const vehicles = selectedMany('transport');
  const rows = [
    ['Jamaah', value('nama') + ' · ' + value('pax') + ' pax'],
    ['Keberangkatan', value('berangkat') + ' – ' + value('pulang')],
    ['Penerbangan', selected('maskapai') + ' · ' + selected('kelas')],
    ['Hotel Makkah', makkah.length ? makkah.join(', ') : 'Belum dipilih'],
    ['Hotel Madinah', madinah.length ? madinah.join(', ') : 'Belum dipilih'],
    ['Transportasi', vehicles.length ? vehicles.join(', ') : 'Belum dipilih'],
    ['Add On', addons.length ? addons.join(', ') : 'Tidak ada']
  ];
  const summary = document.getElementById('summaryContent');
  summary.replaceChildren();
  rows.forEach(([label, detail]) => {
    const line = document.createElement('div');
    const heading = document.createElement('b');
    heading.textContent = label + ': ';
    line.append(heading, document.createTextNode(detail));
    summary.appendChild(line);
  });
}
function showStep(n) {
  currentStep = n;
  document.querySelectorAll('.form-step').forEach(s => s.classList.toggle('active', Number(s.dataset.step) === n));
  document.getElementById('progressText').textContent = String(n).padStart(2, '0');
  document.getElementById('progressBar').style.width = (n / totalSteps * 100) + '%';
  document.getElementById('prevBtn').disabled = n === 1;
  document.getElementById('nextBtn').hidden = n === totalSteps;
  document.getElementById('submitBtn').hidden = n !== totalSteps;
  if (n === totalSteps) updateSummary();
  document.querySelector('.booking-form').scrollIntoView({behavior:'smooth', block:'start'});
}
function validateStep() {
  const section = document.querySelector(`.form-step[data-step="${currentStep}"]`);
  for (const field of [...section.querySelectorAll('[required]')]) {
    if (!field.checkValidity()) { field.reportValidity(); return false; }
  }
  if (currentStep === 1) {
    const start = form.elements.berangkat.value, end = form.elements.pulang.value;
    if (start && end && end < start) { alert('Tanggal kepulangan tidak boleh lebih awal dari tanggal keberangkatan.'); return false; }
    if (start && end && end === start) { alert('Tanggal kepulangan harus setelah tanggal keberangkatan.'); return false; }
  }
  return true;
}
document.getElementById('nextBtn').addEventListener('click', () => { if (validateStep()) showStep(Math.min(totalSteps, currentStep + 1)); });
document.getElementById('prevBtn').addEventListener('click', () => showStep(Math.max(1, currentStep - 1)));
document.querySelectorAll('[name="makkahRing"]').forEach(r => r.addEventListener('change', () => renderHotels('makkah', selected('makkahRing'))));
document.querySelectorAll('[name="madinahRing"]').forEach(r => r.addEventListener('change', () => renderHotels('madinah', selected('madinahRing'))));
form.addEventListener('change', updateSummary);
renderHotels('makkah', 'Makkah Ring 1');
renderHotels('madinah', 'Madinah Ring 1');
renderTransport();
form.addEventListener('submit', e => {
  e.preventDefault();
  if (!validateStep()) return;
  const addons = [...form.querySelectorAll('[name="addon"]:checked')].map(x => x.value);
  const message = [
    '*KONSULTASI CUSTOM UMROH — UMROHVIP*','', '*DATA JAMAAH*',
    `Nama: ${value('nama')}`, `WhatsApp: ${value('telepon')}`, `Email: ${value('email')}`,
    `Jumlah jamaah: ${value('pax')} pax`, `Jumlah anak: ${value('anak')}`,'', '*DETAIL PERJALANAN*',
    `Keberangkatan: ${value('berangkat')}`, `Kepulangan: ${value('pulang')}`, `Durasi: ${value('durasi')} hari`,
    `Fleksibilitas: ${value('fleksibilitas')}`, `Maskapai: ${selected('maskapai')}`, `Kelas: ${selected('kelas')}`,'',
    '*HOTEL MAKKAH*', `Area: ${selected('makkahRing')}`, `Pilihan hotel: ${selectedMany('makkahHotel').join(', ') || 'Belum dipilih'}`,
    `Tipe kamar: ${value('makkahRoom')} · Jumlah: ${value('makkahRooms')}`,'', '*HOTEL MADINAH*',
    `Area: ${selected('madinahRing')}`, `Pilihan hotel: ${selectedMany('madinahHotel').join(', ') || 'Belum dipilih'}`,
    `Tipe kamar: ${value('madinahRoom')} · Jumlah: ${value('madinahRooms')}`,'',
    `Pilihan transportasi: ${selectedMany('transport').join(', ') || 'Belum dipilih'}`,
    `Add On: ${addons.length ? addons.join(', ') : 'Tidak ada'}`, `Catatan: ${value('catatan')}`,'',
    'Mohon dibantu konsultasi dan estimasi harga. Terima kasih.'
  ].join('\n');
  window.open(`https://wa.me/6281932383449?text=${encodeURIComponent(message)}`, '_blank');
});
