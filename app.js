// ===================================================
// HarvestIQ – script.js
// ===================================================

/* ========== NAVIGATION ========== */
function goTo(sectionId) {
  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.nav-link').forEach(a => a.classList.remove('active'));

  const target = document.getElementById(sectionId);
  if (target) target.classList.add('active');

  const link = document.querySelector(`.nav-link[data-section="${sectionId}"]`);
  if (link) link.classList.add('active');

  closeMobileMenu();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

document.querySelectorAll('.nav-link').forEach(a => {
  a.addEventListener('click', e => {
    e.preventDefault();
    goTo(a.dataset.section);
  });
});

document.querySelectorAll('.m-link').forEach(a => {
  a.addEventListener('click', e => {
    e.preventDefault();
    goTo(a.dataset.section);
  });
});

document.querySelector('.logo').addEventListener('click', () => goTo('home'));

/* Mobile menu toggle */
const menuToggle = document.getElementById('menuToggle');
const mobileMenu = document.getElementById('mobileMenu');
menuToggle.addEventListener('click', () => mobileMenu.classList.toggle('open'));
function closeMobileMenu() { mobileMenu.classList.remove('open'); }

/* ========== DIAGNOSE ========== */

const selectedCrop = { value: '' };

document.querySelectorAll('.crop-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.crop-btn').forEach(b => b.classList.remove('selected'));
    btn.classList.add('selected');
    selectedCrop.value = btn.dataset.crop;
  });
});

const DISEASE_DB = {
  Rice: {
    default: {
      name: 'Rice Blast',
      severity: 'danger',
      desc: 'A fungal disease caused by Magnaporthe oryzae, common in humid Philippine conditions. It affects leaves, nodes, and panicles.',
      treatments: ['Apply tricyclazole or isoprothiolane fungicide', 'Avoid excessive nitrogen fertilizer', 'Use resistant varieties like PSB Rc14', 'Drain fields periodically to reduce humidity', 'Remove and burn infected plant debris']
    },
    white_powder: {
      name: 'Powdery Mildew',
      severity: 'warning',
      desc: 'Fungal disease causing white powdery coating on leaves, typically appearing during warm, dry conditions.',
      treatments: ['Apply sulfur-based fungicide', 'Improve air circulation in the field', 'Avoid overhead irrigation', 'Remove severely infected leaves']
    },
    yellow_leaves: {
      name: 'Tungro Virus Disease',
      severity: 'danger',
      desc: 'A viral disease transmitted by the green leafhopper (GLH). Infected plants show yellow-orange discoloration and stunted growth.',
      treatments: ['Control GLH using imidacloprid or buprofezin', 'Remove and destroy infected plants immediately', 'Plant resistant varieties (IR64, NSIC Rc222)', 'Synchronize planting in the barangay', 'Delay planting to avoid peak GLH migration']
    },
    rotting_stem: {
      name: 'Sheath Blight',
      severity: 'danger',
      desc: 'Caused by Rhizoctonia solani fungus. Lesions appear on leaf sheaths near water level and can girdle the entire plant.',
      treatments: ['Apply validamycin or hexaconazole fungicide', 'Reduce plant density to improve air flow', 'Drain field 1 week before panicle initiation', 'Avoid excessive nitrogen fertilization']
    },
    insects: {
      name: 'Rice Stem Borer Infestation',
      severity: 'warning',
      desc: 'Larvae of moths that bore into rice stems causing "dead heart" at tillering and "white ear" at heading stage.',
      treatments: ['Apply chlorpyrifos or carbofuran at egg-mass stage', 'Release Trichogramma parasitoid wasps', 'Clip and submerge egg masses when found', 'Set up light traps to monitor adult moths', 'Rotate crops to break pest cycle']
    },
    healthy: {
      name: 'No Disease Detected',
      severity: 'good',
      desc: 'Your rice crop appears healthy! Continue your current crop management practices.',
      treatments: ['Maintain regular fertilizer schedule (14-14-14)', 'Monitor weekly for early signs of disease', 'Keep field bund height consistent', 'Ensure adequate drainage', 'Record planting date and expected harvest']
    }
  },
  Corn: {
    brown_spots: {
      name: 'Northern Corn Leaf Blight',
      severity: 'warning',
      desc: 'Caused by Exserohilum turcicum. Produces long, cigar-shaped gray-green to tan lesions on corn leaves.',
      treatments: ['Apply mancozeb or azoxystrobin fungicide', 'Plant tolerant hybrids (NK 7328, Pioneer P3482)', 'Ensure proper spacing (75cm x 25cm)', 'Avoid planting in low-lying poorly drained areas', 'Crop rotation with non-host crops']
    },
    default: {
      name: 'Corn Downy Mildew (White Ear Rot)',
      severity: 'danger',
      desc: 'A major disease in the Philippines caused by Peronosclerospora philippinensis. Infected plants are white, stunted, and sterile.',
      treatments: ['Use metalaxyl seed treatment before planting', 'Plant resistant varieties (IPB Var 6, Pioneer 30B08)', 'Remove infected plants within 2 weeks of emergence', 'Avoid planting during rainy season peak', 'Report to DA PhilRice immediately for assistance']
    },
    insects: {
      name: 'Fall Armyworm Infestation',
      severity: 'danger',
      desc: 'Spodoptera frugiperda — an invasive pest devastating corn in the Philippines. Look for frass (sawdust-like droppings) in the whorl.',
      treatments: ['Apply emamectin benzoate or chlorantraniliprole', 'Use Bacillus thuringiensis (Bt) for organic control', 'Apply sand-soil mixture in the whorl at early infestation', 'Set up pheromone traps to monitor adult moths', 'Scout fields every 2-3 days during vegetative stage']
    }
  },
  Tomato: {
    default: {
      name: 'Early Blight (Alternaria)',
      severity: 'warning',
      desc: 'Fungal disease causing dark brown spots with concentric rings on older leaves. Common during warm, humid weather in lowland Philippines.',
      treatments: ['Apply mancozeb (Dithane M-45) or chlorothalonil', 'Remove infected leaves immediately', 'Stake plants to improve air circulation', 'Avoid overhead watering; use drip irrigation', 'Mulch to reduce soil splash']
    },
    white_powder: {
      name: 'Powdery Mildew',
      severity: 'warning',
      desc: 'White powdery patches on leaves caused by Oidium lycopersici, common in dry warm conditions.',
      treatments: ['Apply sulfur dust or potassium bicarbonate spray', 'Space plants adequately for airflow', 'Avoid high nitrogen fertilizer rates', 'Remove heavily infected plant parts']
    },
    rotting_stem: {
      name: 'Bacterial Wilt',
      severity: 'danger',
      desc: 'Caused by Ralstonia solanacearum — the most devastating tomato disease in the Philippines. Plants wilt suddenly and die within days.',
      treatments: ['No effective chemical treatment available', 'Remove and destroy infected plants immediately', 'Avoid replanting solanaceous crops for 3 years', 'Use resistant variety like Marikit F1', 'Improve soil drainage; avoid waterlogging', 'Disinfect tools with 70% alcohol between plants']
    }
  },
  Eggplant: {
    default: {
      name: 'Phomopsis Blight',
      severity: 'warning',
      desc: 'Causes circular brown spots on leaves, stems, and fruits. Common during wet seasons in the Philippines.',
      treatments: ['Apply mancozeb or copper-based fungicide', 'Prune infected leaves and branches', 'Increase plant spacing for better air circulation', 'Avoid overhead irrigation']
    },
    insects: {
      name: 'Eggplant Fruit and Shoot Borer (EFSB)',
      severity: 'danger',
      desc: 'Leucinodes orbonalis — the most damaging pest of eggplant. Larvae bore into shoots and fruits causing "dead hearts" and unmarketable produce.',
      treatments: ['Remove and destroy wilted shoots immediately', 'Bag fruits before borer entry (3-4 cm diameter)', 'Apply Bacillus thuringiensis (Bt) spray', 'Release Trichogramma evanescens egg parasitoids', 'Use pheromone traps to monitor adult population']
    }
  },
  Kamote: {
    default: {
      name: 'Weevil Infestation (Cylas formicarius)',
      severity: 'warning',
      desc: 'Sweet potato weevil bores into vines and roots, causing rotting and unpleasant taste. Major pest in all Philippine regions.',
      treatments: ['Hill up soil around base of plants to protect roots', 'Harvest on time; avoid late harvest', 'Remove and destroy crop debris after harvest', 'Use clean, weevil-free vine cuttings for planting', 'Apply entomopathogenic nematodes for biological control']
    },
    rotting_stem: {
      name: 'Stem Rot (Fusarium wilt)',
      severity: 'danger',
      desc: 'Fusarium oxysporum causes yellowing, wilting, and rotting of the stem base. Plants die prematurely.',
      treatments: ['Use disease-free vine cuttings', 'Avoid planting in infected soil for 2-3 years', 'Apply Trichoderma harzianum as biological control', 'Improve soil drainage', 'Rotate with non-susceptible crops like corn']
    }
  },
  Ampalaya: {
    default: {
      name: 'Downy Mildew',
      severity: 'warning',
      desc: 'Causes yellow patches on upper leaf surface with grayish-purple growth underneath. Common during cool humid weather.',
      treatments: ['Apply metalaxyl + mancozeb (Ridomil Gold) fungicide', 'Avoid overhead irrigation; use drip system', 'Remove infected leaves and destroy', 'Ensure proper trellis spacing for air movement']
    }
  },
  Cabbage: {
    default: {
      name: 'Black Rot (Xanthomonas campestris)',
      severity: 'danger',
      desc: 'Bacterial disease causing V-shaped yellow lesions at leaf margins. Spreads quickly in warm rainy conditions.',
      treatments: ['Apply copper hydroxide (Kocide) bactericide', 'Use hot water treated seeds (50°C for 25 minutes)', 'Remove and destroy infected plants', 'Avoid overhead irrigation', 'Crop rotation for 2-3 years']
    },
    holes: {
      name: 'Diamondback Moth (DBM) Infestation',
      severity: 'warning',
      desc: 'Plutella xylostella larvae create "window pane" holes in leaves. Most serious cabbage pest in the Philippines.',
      treatments: ['Apply Bacillus thuringiensis (Bt) every 5-7 days', 'Use spinosad or indoxacarb insecticide', 'Install yellow sticky traps to monitor adults', 'Avoid consecutive insecticide applications to prevent resistance', 'Intercrop with aromatic plants to deter adults']
    }
  },
  Banana: {
    default: {
      name: "Panama Wilt (Fusarium Wilt)",
      severity: 'danger',
      desc: "Caused by Fusarium oxysporum f.sp. cubense. Leaves yellow from the oldest, plant collapses. No cure once infected.",
      treatments: ['Use certified disease-free tissue-cultured planting materials', 'Do not plant in infested soil without 3 years rest', 'Disinfect all farm tools before entering the field', 'Report to DA/PhilRice for soil sampling and assessment', 'Plant resistant varieties like FHIA-01, Cardaba']
    },
    black_lesions: {
      name: "Black Sigatoka",
      severity: 'danger',
      desc: "Mycosphaerella fijiensis — severe fungal disease causing black leaf streaks that merge, killing leaves prematurely. Reduces fruit yield by 50%+.",
      treatments: ['Apply systemic fungicide (propiconazole, trifloxystrobin)', 'Remove and destroy severely infected leaves', 'Deleaf regularly to remove disease inoculum', 'Ensure proper drainage to reduce humidity', 'Avoid over-fertilizing with nitrogen']
    }
  }
};

function runDiagnosis() {
  const crop = selectedCrop.value;
  if (!crop) { showToast('⚠️ Please select a crop first!'); return; }

  const symptoms = [...document.querySelectorAll('#symptomGrid input:checked')].map(c => c.value);
  const weather  = document.getElementById('weatherSelect').value;

  const cropDB = DISEASE_DB[crop];
  let result = null;

  if (symptoms.length === 0 && !weather) {
    showToast('⚠️ Please select at least one symptom.'); return;
  }

  // Match best disease
  for (const sym of symptoms) {
    if (cropDB && cropDB[sym]) { result = cropDB[sym]; break; }
  }
  if (!result) {
    result = (cropDB && symptoms.length === 0) ? (cropDB['healthy'] || cropDB['default']) : (cropDB && cropDB['default']);
  }
  if (!result) result = { name: 'Unknown Issue', severity: 'warning', desc: 'No matching disease profile found for this crop/symptom combination. Please consult your local DA Agricultural Technologist.', treatments: ['Contact DA Provincial Agricultural Office', 'Bring a sample to PhilRice Research Station', 'Take photos of symptoms for expert diagnosis'] };

  renderDiagnosisResult(crop, result, symptoms.length === 0);
}

function renderDiagnosisResult(crop, result, isHealthy) {
  const resultEl = document.getElementById('diagnosisResult');
  const badgeClass = { danger: 'badge-danger', warning: 'badge-warning', good: 'badge-good' }[result.severity];
  const badgeLabel = { danger: '🔴 Severe', warning: '🟡 Moderate', good: '🟢 Healthy' }[result.severity];

  resultEl.innerHTML = `
    <div class="result-disease">
      <span class="disease-badge ${badgeClass}">${badgeLabel}</span>
      <div class="disease-name">${result.name}</div>
      <p class="disease-desc">Crop: <strong>${crop}</strong> — ${result.desc}</p>
      <h4 style="margin-bottom:10px;color:var(--green-deep);font-size:0.88rem;text-transform:uppercase;letter-spacing:1px;">Recommended Actions</h4>
      <ul class="treatment-list">
        ${result.treatments.map(t => `<li>${t}</li>`).join('')}
      </ul>
      <p style="margin-top:16px;font-size:0.78rem;color:var(--text-light);">⚠️ Always verify with your local Agricultural Technologist (AT) before applying chemicals.</p>
    </div>`;
  showToast('✅ Diagnosis complete!');
}

/* ========== PLANNER ========== */

const CROP_PLANS = {
  Rice: {
    emoji: '🌾',
    duration: '105–120 days',
    regions: {
      Luzon:    { plantMonths: 'June–July (wet) or Nov–Dec (dry)', harvestMonths: 'Oct–Nov or Mar–Apr' },
      Visayas:  { plantMonths: 'May–June or Oct–Nov', harvestMonths: 'Sept–Oct or Feb–Mar' },
      Mindanao: { plantMonths: 'June–July or Dec–Jan', harvestMonths: 'Oct–Nov or Apr–May' }
    },
    timeline: [
      { phase: 'Land Preparation', start: 'Month 1, Week 1–2', task: 'Plow, harrow, and level the field. Apply basal fertilizer (14-14-14).', note: '3–7 days before transplanting' },
      { phase: 'Seeding/Transplanting', start: 'Month 1, Week 3', task: 'Sow seeds in seedbed or transplant 21-day old seedlings.', note: '1–2 seedlings per hill, 20x20cm spacing' },
      { phase: 'Tillering', start: 'Month 2, Week 1', task: 'Apply 1st top dressing (Urea 46-0-0). Monitor for golden snail and leaf folder.', note: 'Critical growth stage' },
      { phase: 'Panicle Initiation', start: 'Month 2–3', task: 'Apply 2nd top dressing (KCl). Apply fungicide for blast prevention.', note: '45–55 days after transplanting' },
      { phase: 'Heading & Flowering', start: 'Month 3', task: 'Monitor for rice bugs. Maintain 5cm water level. Avoid pesticide spraying.', note: '65–75 days after transplanting' },
      { phase: 'Maturity & Harvest', start: 'Month 3–4', task: 'Drain field 2 weeks before harvest. Harvest when 85–90% of panicles are golden yellow.', note: '105–120 days after transplanting' }
    ],
    costs: [
      { item: 'Seeds (certified)', qty: '40 kg/ha', cost: 2400 },
      { item: 'Land Preparation', qty: '1 ha', cost: 4500 },
      { item: 'Fertilizer (14-14-14 + Urea)', qty: 'recommended', cost: 5500 },
      { item: 'Pesticide/Fungicide', qty: 'season', cost: 3000 },
      { item: 'Irrigation', qty: 'season', cost: 2000 },
      { item: 'Labor (transplanting + harvest)', qty: 'season', cost: 8000 }
    ],
    pricePerKg: 18,
    yieldPerHa: 5000
  },
  Corn: {
    emoji: '🌽',
    duration: '90–105 days',
    regions: {
      Luzon:    { plantMonths: 'March–April or Oct–Nov', harvestMonths: 'June–July or Jan–Feb' },
      Visayas:  { plantMonths: 'April–May or Oct–Nov', harvestMonths: 'July–Aug or Jan–Feb' },
      Mindanao: { plantMonths: 'Feb–Mar or Aug–Sept', harvestMonths: 'May–June or Nov–Dec' }
    },
    timeline: [
      { phase: 'Land Preparation', start: 'Week 1', task: 'Plow and harrow. Apply lime if soil pH < 5.5.', note: '1 week before planting' },
      { phase: 'Planting', start: 'Week 2', task: 'Plant 1–2 seeds/hill at 75x25cm spacing. Apply Furadan at planting.', note: 'Seed rate: 20–25 kg/ha' },
      { phase: 'Vegetative Stage', start: 'Week 3–6', task: 'Apply complete fertilizer at knee-high stage. Monitor for fall armyworm in whorl.', note: 'Most critical pest window' },
      { phase: 'Silking', start: 'Week 8–9', task: 'Apply 2nd fertilizer (Urea). Ensure adequate moisture during pollination.', note: 'Irrigation critical if dry' },
      { phase: 'Grain Filling', start: 'Week 10–11', task: 'Monitor for corn earworm. Maintain field hygiene.', note: 'Reduce irrigation gradually' },
      { phase: 'Harvest', start: 'Week 13–15', task: 'Harvest when husk is dry and brown. Dry to 14% moisture before storage.', note: '90–105 days after planting' }
    ],
    costs: [
      { item: 'Hybrid Seed', qty: '25 kg/ha', cost: 5000 },
      { item: 'Land Preparation', qty: '1 ha', cost: 3500 },
      { item: 'Fertilizer', qty: 'recommended', cost: 6000 },
      { item: 'Pesticide', qty: 'season', cost: 3500 },
      { item: 'Labor', qty: 'season', cost: 7000 }
    ],
    pricePerKg: 14,
    yieldPerHa: 6000
  },
  Tomato: {
    emoji: '🍅',
    duration: '90–120 days',
    regions: {
      Luzon:    { plantMonths: 'Oct–Dec (best: cool dry season)', harvestMonths: 'Jan–Mar' },
      Visayas:  { plantMonths: 'Nov–Jan', harvestMonths: 'Feb–Apr' },
      Mindanao: { plantMonths: 'Oct–Dec', harvestMonths: 'Jan–Mar' }
    },
    timeline: [
      { phase: 'Seedling Preparation', start: 'Week 1–3', task: 'Sow seeds in seedling trays. Transplant at 4–6 leaf stage (25–30 days).', note: 'Use coco peat medium' },
      { phase: 'Transplanting', start: 'Week 4', task: 'Transplant at 60x40cm spacing. Apply Trichoderma to soil.', note: 'Afternoon transplanting preferred' },
      { phase: 'Vegetative', start: 'Week 5–7', task: 'Stake plants. Apply complete fertilizer. Monitor for early blight.', note: 'Trellising essential' },
      { phase: 'Flowering', start: 'Week 7–9', task: 'Foliar fertilize with high-K fertilizer. Control aphids and thrips.', note: 'Avoid excessive nitrogen' },
      { phase: 'Fruiting', start: 'Week 9–13', task: 'Prune suckers. Apply calcium spray for blossom end rot prevention.', note: 'Regular harvesting encourages production' },
      { phase: 'Final Harvest', start: 'Week 13–17', task: 'Harvest mature green to breaker stage for market. Remove plants after peak production.', note: 'Multiple harvest rounds' }
    ],
    costs: [
      { item: 'Hybrid Seed', qty: '30 g/ha', cost: 3000 },
      { item: 'Land Prep + Beds', qty: '1 ha', cost: 5000 },
      { item: 'Fertilizer (basal + foliar)', qty: 'season', cost: 8000 },
      { item: 'Pesticide/Fungicide', qty: 'season', cost: 6000 },
      { item: 'Staking materials', qty: '1 ha', cost: 4000 },
      { item: 'Labor', qty: 'season', cost: 12000 }
    ],
    pricePerKg: 35,
    yieldPerHa: 20000
  },
  Eggplant: {
    emoji: '🍆',
    duration: '70–85 days to first harvest',
    regions: {
      Luzon:    { plantMonths: 'Year-round; best Oct–Mar', harvestMonths: '70 days after transplant' },
      Visayas:  { plantMonths: 'Year-round; best Oct–Mar', harvestMonths: '70 days after transplant' },
      Mindanao: { plantMonths: 'Year-round', harvestMonths: '70 days after transplant' }
    },
    timeline: [
      { phase: 'Seedling', start: 'Week 1–4', task: 'Sow seeds in seedling trays. Harden seedlings before transplanting.', note: '4–5 weeks in seedbed' },
      { phase: 'Transplanting', start: 'Week 5', task: 'Transplant at 75x50cm. Apply Furadan granules at planting hole.', note: 'For EFSB prevention' },
      { phase: 'Establishment', start: 'Week 6–8', task: 'Apply 14-14-14 fertilizer. Install stakes. Scout for EFSB larvae.', note: 'Remove wilted shoots immediately' },
      { phase: 'Flowering', start: 'Week 9–11', task: 'Bag developing fruits using PE bags. Apply foliar nutrients.', note: 'Fruit bagging = organic EFSB control' },
      { phase: 'Harvest', start: 'Week 11+', task: 'Harvest every 2–3 days at desired market size. Continue for 4–6 months.', note: 'Continuous production crop' }
    ],
    costs: [
      { item: 'Hybrid Seed', qty: '50 g/ha', cost: 2500 },
      { item: 'Land Preparation', qty: '1 ha', cost: 3500 },
      { item: 'Fertilizer', qty: 'season', cost: 7000 },
      { item: 'Pesticide (EFSB control)', qty: 'season', cost: 5000 },
      { item: 'Labor', qty: 'season', cost: 10000 }
    ],
    pricePerKg: 40,
    yieldPerHa: 15000
  },
  Kamote: {
    emoji: '🍠',
    duration: '90–120 days',
    regions: {
      Luzon:    { plantMonths: 'May–June (wet season)', harvestMonths: 'Aug–Oct' },
      Visayas:  { plantMonths: 'May–July', harvestMonths: 'Aug–Oct' },
      Mindanao: { plantMonths: 'Year-round', harvestMonths: '90–120 days after planting' }
    },
    timeline: [
      { phase: 'Land Preparation', start: 'Week 1', task: 'Plow and form ridges 75cm apart. Apply organic compost.', note: '2–3 weeks before planting' },
      { phase: 'Planting', start: 'Week 2', task: 'Plant 20–25cm vine cuttings on top of ridges, 30cm apart.', note: 'Use certified weevil-free cuttings' },
      { phase: 'Vine Training', start: 'Week 3–6', task: 'Train vines on the ridge. Apply fertilizer (16-20-0).', note: 'Control weeds around base' },
      { phase: 'Root Development', start: 'Week 6–10', task: 'Hill up soil around base. Stop irrigation 2 weeks before harvest.', note: 'Avoid disturbing vines' },
      { phase: 'Harvest', start: 'Week 13–17', task: 'Harvest when leaves start yellowing. Cure tubers 4–7 days before storage.', note: '90–120 days after planting' }
    ],
    costs: [
      { item: 'Vine cuttings', qty: '20,000 cuttings/ha', cost: 2000 },
      { item: 'Land Preparation', qty: '1 ha', cost: 3000 },
      { item: 'Fertilizer + compost', qty: 'season', cost: 4000 },
      { item: 'Pesticide (weevil)', qty: 'season', cost: 2000 },
      { item: 'Labor', qty: 'season', cost: 6000 }
    ],
    pricePerKg: 25,
    yieldPerHa: 10000
  },
  Cabbage: {
    emoji: '🥬',
    duration: '60–90 days after transplant',
    regions: {
      Luzon:    { plantMonths: 'Oct–Jan (Benguet/Bukidnon highlands)', harvestMonths: 'Dec–Mar' },
      Visayas:  { plantMonths: 'Oct–Dec', harvestMonths: 'Jan–Mar' },
      Mindanao: { plantMonths: 'Oct–Jan (Bukidnon, Davao highlands)', harvestMonths: 'Dec–Mar' }
    },
    timeline: [
      { phase: 'Seedbed', start: 'Week 1–3', task: 'Sow seeds in raised seedbeds. Protect from heavy rains and strong sun.', note: '25–30 days to transplant size' },
      { phase: 'Transplanting', start: 'Week 4', task: 'Transplant at 60x50cm spacing. Apply Trichoderma at transplanting.', note: 'Water thoroughly after transplant' },
      { phase: 'Vegetative', start: 'Week 5–8', task: 'Apply ammonium sulfate top dressing. Scout for DBM and cutworm.', note: 'Critical DBM management period' },
      { phase: 'Head Formation', start: 'Week 8–12', task: 'Reduce nitrogen; apply potassium fertilizer. Foliar calcium prevents tip burn.', note: 'Maintain consistent moisture' },
      { phase: 'Harvest', start: 'Week 12–16', task: 'Harvest when heads are firm and compact. Cut at base, leaving 2–3 wrapper leaves.', note: 'Avoid harvesting in rain' }
    ],
    costs: [
      { item: 'Hybrid Seed', qty: '150 g/ha', cost: 3500 },
      { item: 'Land Preparation', qty: '1 ha', cost: 4000 },
      { item: 'Fertilizer', qty: 'season', cost: 7500 },
      { item: 'Pesticide (DBM)', qty: 'season', cost: 5500 },
      { item: 'Labor', qty: 'season', cost: 9000 }
    ],
    pricePerKg: 30,
    yieldPerHa: 25000
  },
  Ampalaya: {
    emoji: '🫑',
    duration: '55–70 days to first harvest',
    regions: {
      Luzon:    { plantMonths: 'Year-round; best Feb–May', harvestMonths: '55 days after transplant' },
      Visayas:  { plantMonths: 'Year-round', harvestMonths: '55 days after transplant' },
      Mindanao: { plantMonths: 'Year-round', harvestMonths: '55 days after transplant' }
    },
    timeline: [
      { phase: 'Seed Treatment & Planting', start: 'Week 1', task: 'Nick or soak seeds 24 hours. Direct seed at 2m x 1m spacing in hill.', note: '2 seeds/hill, thin to 1' },
      { phase: 'Trellis Setup', start: 'Week 2–3', task: 'Install bamboo or wire trellis (1.5–2m height). Train vines early.', note: 'Trellis essential for good yield' },
      { phase: 'Vegetative', start: 'Week 3–5', task: 'Apply complete fertilizer. Remove lateral branches below 30cm.', note: 'Monitor for downy mildew' },
      { phase: 'Flowering', start: 'Week 5–7', task: 'Hand pollinate early morning if bee activity is low. Apply potassium foliar.', note: 'Increase fruit set' },
      { phase: 'Harvest', start: 'Week 8+', task: 'Harvest every 2 days when fruit is full-sized but still firm and green.', note: 'Harvesting prolongs production' }
    ],
    costs: [
      { item: 'Seed', qty: '2 kg/ha', cost: 1500 },
      { item: 'Land Prep + Trellis', qty: '1 ha', cost: 8000 },
      { item: 'Fertilizer', qty: 'season', cost: 5000 },
      { item: 'Pesticide/Fungicide', qty: 'season', cost: 3000 },
      { item: 'Labor', qty: 'season', cost: 8000 }
    ],
    pricePerKg: 50,
    yieldPerHa: 8000
  },
  Banana: {
    emoji: '🍌',
    duration: '10–15 months to first bunch',
    regions: {
      Luzon:    { plantMonths: 'May–June or Nov–Dec', harvestMonths: '10–12 months after planting' },
      Visayas:  { plantMonths: 'May–July', harvestMonths: '10–13 months after planting' },
      Mindanao: { plantMonths: 'Year-round', harvestMonths: '10–15 months after planting' }
    },
    timeline: [
      { phase: 'Land Prep & Hole Digging', start: 'Month 1', task: 'Dig planting holes 60x60x60cm. Apply organic compost + fertilizer.', note: '3x3m spacing for Lakatan' },
      { phase: 'Planting', start: 'Month 1', task: 'Plant tissue-cultured or sword sucker at center of hole. Apply mulch.', note: 'Use disease-free planting material' },
      { phase: 'Establishment', start: 'Month 2–5', task: 'Fertilize monthly with complete fertilizer. Remove weeds. Deleaf as needed.', note: 'Irrigate during dry season' },
      { phase: 'Bunch Emergence', start: 'Month 8–10', task: 'Remove male bud. Bag bunch with perforated PE bag. Apply fruit fly control.', note: 'Bagging increases market quality' },
      { phase: 'Harvest', start: 'Month 10–15', task: 'Harvest when fingers are full and round (3/4 fill). Handle with care to avoid bruising.', note: 'First ratoon crop follows naturally' }
    ],
    costs: [
      { item: 'Tissue-cultured planting material', qty: '1,111 plants/ha', cost: 22000 },
      { item: 'Land Preparation', qty: '1 ha', cost: 6000 },
      { item: 'Fertilizer (year 1)', qty: 'annual', cost: 12000 },
      { item: 'Bunch bagging', qty: '1 ha', cost: 5000 },
      { item: 'Labor', qty: 'annual', cost: 15000 }
    ],
    pricePerKg: 28,
    yieldPerHa: 18000
  }
};

function generatePlan() {
  const crop   = document.getElementById('plannerCrop').value;
  const region = document.getElementById('plannerRegion').value;
  const sizeRaw = parseFloat(document.getElementById('plotSize').value);
  const size   = isNaN(sizeRaw) || sizeRaw <= 0 ? 1 : sizeRaw;

  if (!crop || !region) { showToast('⚠️ Please select a crop and region.'); return; }

  const plan = CROP_PLANS[crop];
  if (!plan) { showToast('❌ Plan data not available for this crop yet.'); return; }

  const regionInfo = plan.regions[region];
  const totalCost  = plan.costs.reduce((s, c) => s + c.cost, 0) * size;
  const estRevenue = plan.yieldPerHa * size * plan.pricePerKg;
  const estProfit  = estRevenue - totalCost;

  const timelineHTML = plan.timeline.map(t => `
    <div class="tl-item">
      <div class="tl-month">${t.start}</div>
      <div class="tl-task">${t.phase}: ${t.task}</div>
      <div class="tl-note">📌 ${t.note}</div>
    </div>`).join('');

  const costsHTML = plan.costs.map(c => `
    <tr><td>${c.item}</td><td>${c.qty}</td><td>₱${(c.cost * size).toLocaleString()}</td></tr>`).join('');

  document.getElementById('plannerOutput').innerHTML = `
    <div class="plan-result card">
      <div class="plan-title">${plan.emoji} ${crop} Planting Plan</div>
      <div class="plan-region">📍 Region: ${region} &nbsp;|&nbsp; 📐 Plot: ${size} hectare(s) &nbsp;|&nbsp; ⏱ Duration: ${plan.duration}</div>
      
      <div style="background:#f0faf4;border-radius:10px;padding:14px 18px;margin-bottom:24px;">
        <p style="font-size:0.88rem;color:var(--green-deep);"><strong>🌱 Best Planting Window:</strong> ${regionInfo.plantMonths}</p>
        <p style="font-size:0.88rem;color:var(--green-deep);margin-top:6px;"><strong>🌾 Expected Harvest:</strong> ${regionInfo.harvestMonths}</p>
      </div>

      <h4 style="font-family:var(--font-head);font-size:1.1rem;color:var(--green-deep);margin-bottom:16px;">Production Timeline</h4>
      <div class="timeline">${timelineHTML}</div>

      <h4 style="font-family:var(--font-head);font-size:1.1rem;color:var(--green-deep);margin:24px 0 14px;">Estimated Production Cost</h4>
      <table class="cost-table">
        <thead><tr><th>Item</th><th>Quantity</th><th>Cost (₱)</th></tr></thead>
        <tbody>
          ${costsHTML}
          <tr><td colspan="2"><strong>Total Production Cost</strong></td><td>₱${totalCost.toLocaleString()}</td></tr>
        </tbody>
      </table>

      <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:14px;margin-top:20px;">
        <div style="background:#f0faf4;border-radius:10px;padding:16px;text-align:center;">
          <div style="font-size:1.3rem;font-family:var(--font-head);color:var(--green-deep);">₱${totalCost.toLocaleString()}</div>
          <div style="font-size:0.78rem;color:var(--text-light);">Total Cost</div>
        </div>
        <div style="background:#e6f4ff;border-radius:10px;padding:16px;text-align:center;">
          <div style="font-size:1.3rem;font-family:var(--font-head);color:#0070c9;">₱${estRevenue.toLocaleString()}</div>
          <div style="font-size:0.78rem;color:var(--text-light);">Est. Revenue</div>
        </div>
        <div style="background:${estProfit > 0 ? '#edfaf0' : '#fdecea'};border-radius:10px;padding:16px;text-align:center;">
          <div style="font-size:1.3rem;font-family:var(--font-head);color:${estProfit > 0 ? '#219653' : 'var(--danger)'};">₱${estProfit.toLocaleString()}</div>
          <div style="font-size:0.78rem;color:var(--text-light);">Est. Profit</div>
        </div>
      </div>
      <p style="font-size:0.75rem;color:var(--text-light);margin-top:12px;">* Costs and yields are estimates based on DA-recommended practices. Actual values may vary. Market prices as of 2024 reference values.</p>
    </div>`;

  showToast('📅 Plan generated!');
}

/* ========== FARM TRACKER ========== */

let cropEntries = JSON.parse(localStorage.getItem('harvestiq_crops') || '[]');

function saveEntries() { localStorage.setItem('harvestiq_crops', JSON.stringify(cropEntries)); }

function addCropEntry() {
  const name    = document.getElementById('tCropName').value.trim();
  const date    = document.getElementById('tDatePlanted').value;
  const plot    = parseFloat(document.getElementById('tPlotSize').value) || 0;
  const expense = parseFloat(document.getElementById('tExpense').value) || 0;
  const yieldKg = parseFloat(document.getElementById('tYield').value) || 0;
  const price   = parseFloat(document.getElementById('tPrice').value) || 0;
  const status  = document.getElementById('tStatus').value;

  if (!name || !date) { showToast('⚠️ Please enter crop name and planting date.'); return; }

  const entry = { id: Date.now(), name, date, plot, expense, yieldKg, price, status };
  cropEntries.unshift(entry);
  saveEntries();
  renderCropList();
  updateStats();
  clearTrackerForm();
  showToast('✅ Crop entry saved!');
}

function deleteCropEntry(id) {
  cropEntries = cropEntries.filter(e => e.id !== id);
  saveEntries();
  renderCropList();
  updateStats();
  showToast('🗑 Entry deleted.');
}

function clearTrackerForm() {
  ['tCropName','tDatePlanted','tPlotSize','tExpense','tYield','tPrice'].forEach(id => {
    document.getElementById(id).value = '';
  });
  document.getElementById('tStatus').value = 'Growing';
}

function renderCropList(filter = '') {
  const list = document.getElementById('cropList');
  let entries = cropEntries;
  if (filter) entries = entries.filter(e => e.name.toLowerCase().includes(filter.toLowerCase()));

  if (entries.length === 0) {
    list.innerHTML = `<p class="empty-log">${filter ? 'No crops match your search.' : 'No entries yet. Add your first crop above!'}</p>`;
    return;
  }

  list.innerHTML = entries.map(e => {
    const revenue = e.yieldKg * e.price;
    const profit  = revenue - e.expense;
    const profitHTML = e.yieldKg > 0
      ? `<div class="entry-profit ${profit >= 0 ? 'profit-pos' : 'profit-neg'}">${profit >= 0 ? '▲' : '▼'} ₱${Math.abs(profit).toLocaleString()} ${profit >= 0 ? 'profit' : 'loss'}</div>`
      : `<div class="entry-profit" style="color:var(--text-light)">Yield pending</div>`;

    const statusClass = { Growing: 'status-growing', Harvested: 'status-harvested', Failed: 'status-failed' }[e.status];
    const statusIcon  = { Growing: '🌱', Harvested: '✅', Failed: '❌' }[e.status];

    return `<div class="crop-entry">
      <div class="entry-info">
        <div class="entry-name">${e.name}</div>
        <div class="entry-meta">📅 Planted: ${e.date} &nbsp;|&nbsp; 📐 ${e.plot} ha &nbsp;|&nbsp; 💰 ₱${e.expense.toLocaleString()} expenses</div>
        ${e.yieldKg > 0 ? `<div class="entry-meta">🌾 Yield: ${e.yieldKg.toLocaleString()} kg &nbsp;|&nbsp; 💵 ₱${e.price}/kg</div>` : ''}
        ${profitHTML}
      </div>
      <div class="entry-actions">
        <span class="entry-status ${statusClass}">${statusIcon} ${e.status}</span>
        <button class="btn-danger" onclick="deleteCropEntry(${e.id})">Delete</button>
      </div>
    </div>`;
  }).join('');
}

function filterLog() {
  const q = document.getElementById('searchLog').value;
  renderCropList(q);
}

function updateStats() {
  const total = cropEntries.length;
  const expenses = cropEntries.reduce((s, e) => s + e.expense, 0);
  const yieldTotal = cropEntries.reduce((s, e) => s + e.yieldKg, 0);
  const revenue = cropEntries.reduce((s, e) => s + (e.yieldKg * e.price), 0);
  const profit  = revenue - expenses;

  document.getElementById('numCrops').textContent   = total;
  document.getElementById('numExpenses').textContent = `₱${expenses.toLocaleString()}`;
  document.getElementById('numYield').textContent    = `${yieldTotal.toLocaleString()} kg`;
  document.getElementById('numProfit').textContent   = `₱${profit.toLocaleString()}`;
  document.getElementById('numProfit').style.color   = profit >= 0 ? '#219653' : 'var(--danger)';
}

/* ========== TIPS ========== */

const TIPS_DATA = [
  {
    category: 'soil',
    icon: '🪱',
    color: '#795548',
    bg: '#efebe9',
    title: 'How to Improve Soil Fertility Naturally',
    preview: 'Boost your soil without expensive chemicals using compost, vermicast, and green manure.',
    content: `<b>Why soil health matters:</b><br>Healthy soil = healthy crops. Most Philippine farm soils suffer from acidic pH, low organic matter, and nutrient depletion from continuous cropping.<br><br>
    <b>Natural ways to improve your soil:</b>
    <ul>
      <li><b>Compost:</b> Apply 5–10 tons/ha of farm compost before land preparation. It improves drainage, water retention, and provides slow-release nutrients.</li>
      <li><b>Vermicast (worm castings):</b> Apply 2–3 bags/ha as basal. Vermicast has all major and minor nutrients in plant-available form.</li>
      <li><b>Green manure:</b> Plant mungbean or cowpea before your main crop and plow them under 45 days after planting. This adds 60–80 kg N/ha free of cost.</li>
      <li><b>Lime (Agricultural lime / dolomite):</b> If pH is below 5.5, apply 1–2 tons/ha of dolomitic limestone 2–3 weeks before planting.</li>
      <li><b>Crop rotation:</b> Rotating between grass crops (rice, corn) and legumes (mungbean, peanut) naturally restores soil nitrogen.</li>
    </ul>`
  },
  {
    category: 'pest',
    icon: '🐛',
    color: '#e65100',
    bg: '#fff3e0',
    title: 'Integrated Pest Management (IPM) Basics',
    preview: 'Reduce chemical use and save money by combining biological, cultural, and chemical pest controls.',
    content: `<b>What is IPM?</b><br>Integrated Pest Management is the smart combination of pest control methods to minimize crop damage while protecting the environment and reducing cost.<br><br>
    <b>IPM steps for Filipino farmers:</b>
    <ul>
      <li><b>Cultural control:</b> Use resistant varieties, synchronize planting dates in your barangay, practice crop rotation, and plow fields to expose soil pests to birds and sunlight.</li>
      <li><b>Biological control:</b> Release Trichogramma wasps for stem borers, use Bacillus thuringiensis (Bt) for caterpillars, and conserve spiders and dragonflies as natural pest enemies.</li>
      <li><b>Mechanical control:</b> Use yellow sticky traps for thrips and whiteflies, light traps for moths, and hand-pick large caterpillars.</li>
      <li><b>Chemical control (last resort):</b> Use chemicals only when pest population exceeds the Economic Threshold Level (ETL). Choose selective, low-toxicity pesticides.</li>
      <li><b>Monitoring:</b> Scout your field every 3–5 days. Count pest populations and natural enemies before deciding to spray.</li>
    </ul>`
  },
  {
    category: 'water',
    icon: '💧',
    color: '#0277bd',
    bg: '#e1f5fe',
    title: 'Water-Saving Irrigation Techniques',
    preview: 'Use Alternate Wetting and Drying (AWD) for rice to save 30% water while maintaining yield.',
    content: `<b>Water is the most important farm input</b> — and the most wasted. Here's how to use it wisely:<br><br>
    <b>For Rice (AWD — Alternate Wetting and Drying):</b>
    <ul>
      <li>Install a field water tube (perforated PVC pipe inserted 30cm into soil) to monitor water level.</li>
      <li>Re-irrigate only when water level drops to 15cm BELOW soil surface (not when cracked).</li>
      <li>Saves 15–30% water with no yield loss. Reduces greenhouse gas emissions by 48%.</li>
      <li>Do NOT use AWD during flowering (panicle initiation to milky stage) — maintain 5cm standing water.</li>
    </ul>
    <b>For Vegetables (Drip Irrigation):</b>
    <ul>
      <li>Drip systems use 40–70% less water than sprinklers.</li>
      <li>Water directly at root zone, reducing disease from wet foliage.</li>
      <li>A simple bottle drip system can be made from recycled 1.5L bottles for small plots.</li>
    </ul>`
  },
  {
    category: 'harvest',
    icon: '🌾',
    color: '#33691e',
    bg: '#f1f8e9',
    title: 'Post-Harvest Handling to Reduce Losses',
    preview: 'Up to 30% of Philippine farm produce is lost post-harvest. Learn how to reduce these losses.',
    content: `<b>Post-harvest losses cost Filipino farmers billions each year.</b> Here's what you can do:<br><br>
    <b>For Rice:</b>
    <ul>
      <li>Harvest at 20–23% grain moisture to minimize cracking.</li>
      <li>Dry to 14% before milling or storage using flat-bed dryer or clean cement floor.</li>
      <li>Store in metal or plastic sealed containers, not open sacks, to prevent weevil infestation.</li>
    </ul>
    <b>For Vegetables:</b>
    <ul>
      <li>Harvest in the early morning to reduce heat stress on produce.</li>
      <li>Use sharp, clean knives or scissors — bruising accelerates rotting.</li>
      <li>Store in shaded, ventilated areas. Never leave harvest in direct sunlight.</li>
      <li>Pre-cool vegetables immediately after harvest if available.</li>
      <li>Grade produce to maximize market value — separate damaged from market-quality produce.</li>
    </ul>`
  },
  {
    category: 'weather',
    icon: '☀️',
    color: '#f57f17',
    bg: '#fffde7',
    title: 'Preparing Your Farm for El Niño and La Niña',
    preview: 'Philippine farmers face extreme weather regularly. Learn how to climate-proof your farm.',
    content: `<b>El Niño (Drought):</b>
    <ul>
      <li>Switch to drought-tolerant varieties: NSIC Rc480 (Sahod Ulan), PSB Rc82 for rice.</li>
      <li>Shift to less water-intensive crops: mungbean, cowpea, cassava.</li>
      <li>Install water storage structures (small farm reservoirs, rain catchment).</li>
      <li>Apply heavy mulch to conserve soil moisture.</li>
      <li>Irrigate in early morning or late afternoon to reduce evaporation losses.</li>
    </ul>
    <b>La Niña (Heavy Rains / Flooding):</b>
    <ul>
      <li>Use submergence-tolerant rice varieties: NSIC Rc194 (Submarino 1), which survive 2 weeks underwater.</li>
      <li>Establish proper drainage canals in low-lying fields.</li>
      <li>Plant on raised beds for vegetables to prevent waterlogging.</li>
      <li>Apply foliar fertilizers after flooding recedes to help crop recovery.</li>
    </ul>`
  },
  {
    category: 'soil',
    icon: '🧪',
    color: '#4a148c',
    bg: '#f3e5f5',
    title: 'Understanding Soil pH and Why It Matters',
    preview: 'Most Philippine soils are too acidic. Here\'s how to test and fix your soil pH for free.',
    content: `<b>What is Soil pH?</b><br>pH measures soil acidity (0–7) or alkalinity (7–14). Most crops prefer pH 6.0–7.0. Philippine soils average pH 5.0–6.0 — too acidic for many crops.<br><br>
    <b>Effects of wrong pH:</b>
    <ul>
      <li>Below pH 5.5: Aluminum and manganese toxicity, poor phosphorus availability — stunted growth.</li>
      <li>Above pH 7.5: Iron, zinc, and manganese deficiencies — yellowing leaves (chlorosis).</li>
    </ul>
    <b>How to test your soil:</b>
    <ul>
      <li>Use a soil pH testing kit (available at DA offices and farm supply stores for ₱50–200).</li>
      <li>Or bring a 500g soil sample to your Municipal Agriculture Office (MAO) for free soil analysis.</li>
    </ul>
    <b>How to correct pH:</b>
    <ul>
      <li>Too acidic (< 6.0): Apply 1–3 tons/ha agricultural limestone or dolomite (CaMg(CO3)2).</li>
      <li>Too alkaline (> 7.5): Apply elemental sulfur (200–500 kg/ha) or organic matter.</li>
    </ul>`
  },
  {
    category: 'pest',
    icon: '🦟',
    color: '#bf360c',
    bg: '#fbe9e7',
    title: 'Controlling Golden Apple Snails (Kuhol) in Rice',
    preview: 'The golden apple snail destroys young rice plants overnight. Here\'s how to control them effectively.',
    content: `<b>Golden Apple Snail (Pomacea canaliculata)</b> is one of the top 3 pests of irrigated rice in the Philippines, causing up to 40% yield loss when uncontrolled.<br><br>
    <b>Cultural Control:</b>
    <ul>
      <li>Hand-pick snails and egg masses daily for the first 3 weeks after transplanting.</li>
      <li>Install bamboo or wire screens at irrigation inlet canals to block snail entry.</li>
      <li>Drain water briefly after transplanting so snails concentrate in canals for easier collection.</li>
      <li>Place small bamboo stakes or banana leaves in rows to trap egg masses.</li>
    </ul>
    <b>Biological Control:</b>
    <ul>
      <li>Release ducks (itik) after transplanting — they eat snails naturally.</li>
      <li>Encourage snail-eating birds: herons, egrets, and purple gallinules.</li>
    </ul>
    <b>Chemical Control (last resort):</b>
    <ul>
      <li>Apply niclosamide (Bayluscide) at 0.5 ppm in irrigation water at 1 DAT (day after transplant).</li>
      <li>Metalaldehyde baits placed around the field boundary.</li>
    </ul>`
  },
  {
    category: 'harvest',
    icon: '💰',
    color: '#1b5e20',
    bg: '#e8f5e9',
    title: 'Getting Better Prices for Your Produce',
    preview: 'Stop selling only to traders. Explore direct selling, cooperatives, and value-adding to increase income.',
    content: `<b>The price problem:</b> Filipino farmers often get only 20–30% of the retail price. Here's how to change that:<br><br>
    <b>Market Channels to Explore:</b>
    <ul>
      <li><b>Kadiwa Centers:</b> Register at your Municipal Agriculture Office to sell directly to consumers at DA-operated Kadiwa markets.</li>
      <li><b>Farmers' Cooperatives:</b> Join or form a cooperative to negotiate better prices with buyers collectively and access government support (ATI, ACPC loans).</li>
      <li><b>Online Platforms:</b> Sell via Facebook Marketplace, Lazada Lazmall Farmers, or Shopee — especially for specialty or organic produce.</li>
      <li><b>Contract Farming:</b> Approach supermarkets, restaurants, and food companies for direct supply arrangements.</li>
    </ul>
    <b>Value-Adding Ideas:</b>
    <ul>
      <li>Dried vegetables (ampalaya chips, malunggay powder)</li>
      <li>Processed products (tomato paste, banana chips, coconut oil)</li>
      <li>Branded packaging — presentation increases perceived value significantly</li>
    </ul>`
  },
  {
    category: 'water',
    icon: '🌧️',
    color: '#1565c0',
    bg: '#e3f2fd',
    title: 'Rainwater Harvesting for Dry Season Farming',
    preview: 'Collect and store rainwater during the wet season to keep farming through El Niño dry spells.',
    content: `<b>Why harvest rainwater?</b><br>The Philippines receives 2,000–4,000mm of rain annually — but most falls in just 6 months. Storing water lets you extend your growing season and reduce irrigation costs.<br><br>
    <b>Simple Rainwater Harvesting Methods:</b>
    <ul>
      <li><b>Rooftop collection:</b> A 50 sqm roof collects 50,000 liters during a single 100mm rainfall event. Install gutters and lead to a covered tank.</li>
      <li><b>Small Farm Reservoir (SFR):</b> Dig a 10m x 10m x 2m pond in the low corner of your field to capture runoff. Line with plastic sheet if soil is porous.</li>
      <li><b>Check dams:</b> Small earthen barriers placed across seasonal streams or drainage canals capture and recharge groundwater.</li>
      <li><b>Mulching:</b> Apply 5–10cm of rice straw or grass mulch around plants to reduce evaporation by 40–60%.</li>
    </ul>
    <b>Getting support:</b> BSWM and DA-AMIA (Climate Change program) provide free technical assistance and sometimes materials for on-farm water harvesting systems. Contact your Municipal Agriculture Office.`
  }
];

let activeFilter = 'all';

function renderTips(filter = 'all') {
  const grid = document.getElementById('tipsGrid');
  const filtered = filter === 'all' ? TIPS_DATA : TIPS_DATA.filter(t => t.category === filter);

  grid.innerHTML = filtered.map((tip, i) => `
    <div class="tip-card" onclick="openTipModal(${TIPS_DATA.indexOf(tip)})">
      <div class="tip-banner" style="background:${tip.bg};">${tip.icon}</div>
      <div class="tip-body">
        <div class="tip-tag">${tip.category.toUpperCase()}</div>
        <div class="tip-title">${tip.title}</div>
        <div class="tip-preview">${tip.preview}</div>
        <div class="tip-read">Read more →</div>
      </div>
    </div>`).join('');
}

document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    activeFilter = btn.dataset.filter;
    renderTips(activeFilter);
  });
});

function openTipModal(index) {
  const tip = TIPS_DATA[index];
  document.getElementById('modalContent').innerHTML = `
    <div class="modal-tip-icon">${tip.icon}</div>
    <div class="modal-tip-tag">${tip.category.toUpperCase()}</div>
    <div class="modal-tip-title">${tip.title}</div>
    <div class="modal-tip-body">${tip.content}</div>`;
  document.getElementById('modalOverlay').classList.add('open');
}

function closeModal() { document.getElementById('modalOverlay').classList.remove('open'); }

/* ========== TOAST ========== */
function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2800);
}

/* ========== INIT ========== */
renderCropList();
updateStats();
renderTips();