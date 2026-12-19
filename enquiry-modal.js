(function () {
  const WA_NUMBER = '971544901900';
  const MODELS_BY_MAKE = {
    'Toyota': ['Corolla', 'Camry', 'Land Cruiser', 'Land Cruiser Prado', 'Hilux', 'RAV4', 'Yaris', 'Fortuner', 'Hiace', 'Prius'],
    'Nissan': ['Patrol', 'Navara', 'X-Trail', 'Qashqai', 'Altima', 'Maxima', 'Sunny', 'Pathfinder', 'Armada'],
    'Honda': ['Civic', 'Accord', 'CR-V', 'HR-V', 'Pilot', 'Odyssey', 'Jazz', 'City'],
    'Mitsubishi': ['Pajero', 'L200', 'Outlander', 'Eclipse Cross', 'Lancer', 'Triton', 'ASX'],
    'Hyundai': ['Tucson', 'Santa Fe', 'Elantra', 'Sonata', 'Accent', 'Creta', 'Palisade', 'Kona'],
    'Kia': ['Sportage', 'Sorento', 'Carnival', 'Stinger', 'Cerato', 'Optima', 'Telluride', 'Seltos'],
    'Ford': ['F-150', 'Explorer', 'Edge', 'Escape', 'Ranger', 'Mustang', 'Expedition'],
    'BMW': ['3 Series', '5 Series', '7 Series', 'X3', 'X5', 'X6', 'X7', 'M3', 'M5'],
    'Mercedes-Benz': ['C-Class', 'E-Class', 'S-Class', 'GLC', 'GLE', 'GLS', 'G-Class', 'A-Class'],
    'Lexus': ['LX', 'GX', 'RX', 'NX', 'ES', 'LS', 'IS'],
    'Land Rover': ['Defender', 'Discovery', 'Range Rover', 'Range Rover Sport', 'Range Rover Evoque'],
    'Porsche': ['Cayenne', 'Macan', 'Panamera', '911', 'Taycan'],
    'Audi': ['A4', 'A6', 'A8', 'Q5', 'Q7', 'Q8'],
    'Volkswagen': ['Golf', 'Passat', 'Tiguan', 'Touareg', 'Polo'],
    'Mazda': ['CX-5', 'CX-9', 'Mazda3', 'Mazda6', 'BT-50'],
    'Suzuki': ['Jimny', 'Vitara', 'Swift', 'Grand Vitara'],
    'Jeep': ['Wrangler', 'Grand Cherokee', 'Cherokee', 'Compass'],
    'Chevrolet': ['Suburban', 'Tahoe', 'Silverado', 'Traverse', 'Equinox'],
    'Dodge': ['Durango', 'Charger', 'Challenger', 'Journey', 'Hornet'],
    'RAM': ['1500', '2500', '3500', 'ProMaster', 'TRX'],
    'Volvo': ['XC90', 'XC60', 'XC40', 'S60', 'S90'],
    'Jetour': ['T2', 'Dashing', 'X70', 'X70 Plus', 'X90', 'X90 Plus', 'T1'],
    'BYD': ['Atto 3', 'Seal', 'Han', 'Tang', 'Song Plus', 'Dolphin', 'Leopard 5'],
    'Denza': ['D9', 'N7', 'N8', 'Z9 GT'],
    'GAC': ['GS8', 'Emkoo', 'Empow', 'GN8', 'GS3', 'GS4'],
    'Geely': ['Monjaro', 'Coolray', 'Tugella', 'Starray', 'Emgrand', 'Okavango']
  };

  let selectedCondition = 'Any available';

  function buildModal() {
    if (document.getElementById('norbx-enquiry-modal')) return;

    const yearOptions = ['<option value="">Select Year *</option>'];
    for (let y = 2026; y >= 1985; y--) {
      yearOptions.push(`<option value="${y}">${y}</option>`);
    }

    const makeOptions = ['<option value="">Select Make *</option>']
      .concat(Object.keys(MODELS_BY_MAKE).map(m => `<option value="${m}">${m}</option>`))
      .concat(['<option value="__other__">Other / Not Listed</option>']);

    const wrap = document.createElement('div');
    wrap.id = 'norbx-enquiry-modal';
    wrap.className = 'norbx-modal-backdrop';
    wrap.setAttribute('role', 'dialog');
    wrap.setAttribute('aria-modal', 'true');
    wrap.setAttribute('aria-labelledby', 'norbx-modal-title');
    wrap.innerHTML = `
      <div class="norbx-modal-card">
        <div class="norbx-modal-head">
          <div>
            <h3 id="norbx-modal-title">Quick Part Enquiry</h3>
            <p>Fill in your vehicle details and send directly via WhatsApp.</p>
          </div>
          <button type="button" class="norbx-modal-close" aria-label="Close modal">&times;</button>
        </div>
        <form id="norbx-modal-form" novalidate>
          <div class="norbx-modal-grid">
            <div class="norbx-modal-field">
              <label for="nm-make">Vehicle Make *</label>
              <select id="nm-make">${makeOptions.join('')}</select>
              <input type="text" id="nm-make-manual" placeholder="Enter Vehicle Make *" style="display:none;margin-top:6px;" />
            </div>
            <div class="norbx-modal-field">
              <label for="nm-model">Vehicle Model *</label>
              <select id="nm-model"><option value="">Select Make First</option></select>
              <input type="text" id="nm-model-manual" placeholder="Enter Vehicle Model *" style="display:none;margin-top:6px;" />
            </div>
            <div class="norbx-modal-field">
              <label for="nm-year">Year *</label>
              <select id="nm-year">${yearOptions.join('')}</select>
            </div>
            <div class="norbx-modal-field">
              <label for="nm-variant">Variant / Engine</label>
              <input type="text" id="nm-variant" placeholder="e.g. 4.0L V6, 2.5L AWD" />
            </div>
            <div class="norbx-modal-field full">
              <label for="nm-part">Required Part *</label>
              <input type="text" id="nm-part" placeholder="e.g. Complete Engine, Alternator, Headlight" />
            </div>
            <div class="norbx-modal-field full">
              <label for="nm-vin">VIN / Chassis Number (Optional)</label>
              <input type="text" id="nm-vin" placeholder="17-character VIN for exact OEM matching" />
            </div>
            <div class="norbx-modal-field full">
              <label>Part Condition *</label>
              <div class="norbx-modal-conds">
                <button type="button" class="norbx-modal-cond" data-cond="Used">Used</button>
                <button type="button" class="norbx-modal-cond" data-cond="OEM">OEM</button>
                <button type="button" class="norbx-modal-cond" data-cond="Aftermarket">Aftermarket</button>
                <button type="button" class="norbx-modal-cond active" data-cond="Any available">Any available</button>
              </div>
            </div>
          </div>
          <button type="submit" class="norbx-modal-submit">Request via WhatsApp &rarr;</button>
        </form>
      </div>
    `;
    document.body.appendChild(wrap);

    const makeSel = wrap.querySelector('#nm-make');
    const makeManual = wrap.querySelector('#nm-make-manual');
    const modelSel = wrap.querySelector('#nm-model');
    const modelManual = wrap.querySelector('#nm-model-manual');

    makeSel.addEventListener('change', function () {
      const val = this.value;
      modelSel.innerHTML = '<option value="">Select Model *</option>';
      modelManual.style.display = 'none';
      if (val === '__other__') {
        makeManual.style.display = 'block';
        modelSel.innerHTML = '<option value="__other__">Enter Manually Below</option>';
        modelSel.value = '__other__';
        modelManual.style.display = 'block';
      } else {
        makeManual.style.display = 'none';
        (MODELS_BY_MAKE[val] || []).forEach(m => {
          const opt = document.createElement('option');
          opt.value = m;
          opt.textContent = m;
          modelSel.appendChild(opt);
        });
        if (val) {
          const otherOpt = document.createElement('option');
          otherOpt.value = '__other__';
          otherOpt.textContent = 'Other / Not Listed';
          modelSel.appendChild(otherOpt);
        }
      }
    });

    modelSel.addEventListener('change', function () {
      modelManual.style.display = this.value === '__other__' ? 'block' : 'none';
    });

    wrap.querySelectorAll('.norbx-modal-cond').forEach(btn => {
      btn.addEventListener('click', function () {
        wrap.querySelectorAll('.norbx-modal-cond').forEach(b => b.classList.remove('active'));
        this.classList.add('active');
        selectedCondition = this.dataset.cond;
      });
    });

    wrap.querySelector('.norbx-modal-close').addEventListener('click', closeModal);
    wrap.addEventListener('click', function (e) {
      if (e.target === wrap) closeModal();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && wrap.classList.contains('open')) closeModal();
    });

    wrap.querySelector('#norbx-modal-form').addEventListener('submit', function (e) {
      e.preventDefault();
      const make = makeSel.value === '__other__' ? makeManual.value.trim() : makeSel.value;
      const model = modelSel.value === '__other__' ? modelManual.value.trim() : modelSel.value;
      const year = wrap.querySelector('#nm-year').value;
      const variant = wrap.querySelector('#nm-variant').value.trim();
      const part = wrap.querySelector('#nm-part').value.trim();
      const vin = wrap.querySelector('#nm-vin').value.trim();

      if (!make) { alert('Please select or enter a Vehicle Make.'); return; }
      if (!model) { alert('Please select or enter a Vehicle Model.'); return; }
      if (!year) { alert('Please select a Year.'); return; }
      if (!part) { alert('Please enter the Required Part.'); return; }

      const msg = `NEW PART ENQUIRY – NORBX\n─────────────────────────\nVehicle Make: ${make}\nModel: ${model}\nYear: ${year}${variant ? '\nVariant: ' + variant : ''}\nRequired Part: ${part}\nCondition Preference: ${selectedCondition}${vin ? '\nVIN: ' + vin : ''}\n─────────────────────────\nPlease share availability and quotation.`;
      window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`, '_blank');
      closeModal();
    });
  }

  function openModal() {
    buildModal();
    const modal = document.getElementById('norbx-enquiry-modal');
    if (modal) {
      modal.classList.add('open');
      document.body.style.overflow = 'hidden';
    }
    const mobileNav = document.getElementById('mobile-nav');
    if (mobileNav) mobileNav.classList.remove('open');
  }

  function closeModal() {
    const modal = document.getElementById('norbx-enquiry-modal');
    if (modal) {
      modal.classList.remove('open');
      document.body.style.overflow = '';
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('nav .nav-cta, .nav-mobile-drawer .nav-cta').forEach(btn => {
      btn.addEventListener('click', function (e) {
        e.preventDefault();
        openModal();
      });
    });
  });
})();

