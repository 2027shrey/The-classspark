/**
 * The ClassSpark — Interactive Website Logic
 * Update SITE_CONFIG below with your real phone number, WhatsApp number, and website URL.
 */

const SITE_CONFIG = {
  phoneDisplay: '+91 93175 65456',
  whatsappDigits: '919317565456' // Country code + 10-digit number (no '+' or spaces)
};

const SUBJECT_NAMES = {
  physics: 'Physics',
  chemistry: 'Chemistry',
  maths: 'Maths',
  biology: 'Biology'
};

const SUBJECT_DATA = {
  physics: {
    title: 'Class 10 Physics — Numericals, Ray Diagrams & Laws Made Intuitive',
    tag: 'Board Exams 2027 • High-Scoring Numericals',
    summary:
      'Stop memorizing formulas blindly. Our B.Tech tutors break down sign conventions, circuit simplification, and ray diagrams visually so you score full marks on 3-mark and 5-mark numericals.',
    chapters: [
      'Light: Reflection & Refraction',
      'The Human Eye & Colourful World',
      'Electricity (Ohm’s Law & Circuits)',
      'Magnetic Effects of Electric Current',
      'Ray & Circuit Diagram Drills',
      'Competency & Case-Study Numericals'
    ],
    mentorTip:
      'In Board numericals, 1 full mark goes just to writing "Given data", the standard formula, and final SI units. Never jump straight to the answer!',
    conceptLabel: 'Board Exam Step-Mark Formula',
    conceptFormula: '1/f = 1/v − 1/u  |  P = V·I = I²R',
    conceptNote: 'Sign convention checklist practiced live before every optics & electricity problem.'
  },
  chemistry: {
    title: 'Class 10 Chemistry — Reactions, Balancing & Carbon Compounds Simplified',
    tag: 'Board Exams 2027 • Equation Mastery',
    summary:
      'Turn tricky equations and IUPAC naming into effortless points. Learn pattern-based reaction balancing, colour-change tables, and crisp NCERT reasoning answers.',
    chapters: [
      'Chemical Reactions & Equations',
      'Acids, Bases & Salts (pH & Indicators)',
      'Metals & Non-Metals (Metallurgy)',
      'Carbon & Its Compounds (IUPAC & Reactions)',
      'Activity-Based Observation Questions',
      'Assertion–Reason & Lab Viva Prep'
    ],
    mentorTip:
      'Examiners look for state symbols (s, l, g, aq) and specific colour/precipitate keywords—for example, "white precipitate of BaSO₄". We drill exact board keywords!',
    conceptLabel: 'High-Yield Board Equation',
    conceptFormula: 'CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O',
    conceptNote: 'Esterification & saponification differences appear almost every year in 3-mark questions.'
  },
  maths: {
    title: 'Class 10 Maths — Zero Silly Mistakes & Step-by-Step Proof Mastery',
    tag: 'Board Exams 2027 • 100/100 Strategy',
    summary:
      'From Trigonometry identities to Quadratic word problems and Geometry proofs, we focus on clean step presentation, calculation speed checks, and NCERT + Exemplar mastery.',
    chapters: [
      'Real Numbers & Polynomials',
      'Linear Equations & Quadratic Equations',
      'Arithmetic Progressions & Coordinate Geometry',
      'Triangles & Circles (Board Theorems)',
      'Trigonometry & Heights & Distances',
      'Surface Areas, Volumes & Statistics'
    ],
    mentorTip:
      'Always draw a neat, labeled rough figure for Heights & Distances and Mensuration. Even if a final arithmetic step slips, clean step-writing protects 80%+ of your marks.',
    conceptLabel: 'Identity & Discriminant Quick-Check',
    conceptFormula: 'sin²θ + cos²θ = 1  |  D = b² − 4ac',
    conceptNote: 'Time-boxed 20-MCQ speed drills + 5-mark long-answer templates every week.'
  },
  biology: {
    title: 'Class 10 Biology — Crisp Diagrams, Flowcharts & Keyword Answers',
    tag: 'Board Exams 2027 • Visual Memory',
    summary:
      'Ditch long paragraphs! Learn how to convert complex processes like Life Processes and Heredity into clean flowcharts and labeled diagrams that examiners love checking.',
    chapters: [
      'Life Processes (Nutrition, Respiration, Transport)',
      'Control & Coordination (Reflex & Hormones)',
      'How Do Organisms Reproduce?',
      'Heredity (Mendel’s Crosses & Traits)',
      'Our Environment (Food Chains & Ozone)',
      'Diagram Labeling & Flowchart Drills'
    ],
    mentorTip:
      'In Biology, bullet points + a quick neat diagram with 4–5 clear labels on the right side consistently outscore dense 10-line paragraphs.',
    conceptLabel: 'Board Flowchart Strategy',
    conceptFormula: 'Glucose (6C) → Pyruvate (3C) → ATP + CO₂ / Lactic Acid',
    conceptNote: 'Practice Punnett squares and nephron/heart labeling in under 90 seconds.'
  }
};

const LIVE_FEATURES = {
  'answer-writing': {
    title: 'Sample 5-Mark Physics Answer Check',
    badge: 'Examiner Marking Scheme',
    steps: [
      { label: '1. Neat Given Data + SI Unit Conversion (e.g. cm → m)', mark: '+1.0 Mark' },
      { label: '2. Explicit Formula Statement before substitution', mark: '+1.0 Mark' },
      { label: '3. Clean Step-by-Step Substitution & Ray Diagram', mark: '+2.0 Marks' },
      { label: '4. Boxed Final Answer with Correct Unit & Nature', mark: '+1.0 Mark' }
    ],
    takeaway:
      'ClassSpark Tip: Most students lose 1.5 marks per paper just by skipping formulas and units—we make step-marking second nature.'
  },
  'time-mgmt': {
    title: '3-Hour Board Paper Pacing Blueprint',
    badge: 'Finish 15 Mins Early',
    steps: [
      { label: 'Reading Time (15 mins): Pick internal choices & flag easy wins', mark: '0:00' },
      { label: 'Section A (20 MCQs + Assertion-Reason): Crisp, no overthinking', mark: '25 mins' },
      { label: 'Sections B & C (2-Mark & 3-Mark): Bullet points + diagrams', mark: '65 mins' },
      { label: 'Sections D & E (5-Mark + Case Studies) + Final Audit', mark: '75 + 15 mins' }
    ],
    takeaway:
      'ClassSpark Tip: Weekly timed mini-mocks build exam-hall stamina so you never rush the final 5-mark questions.'
  },
  'doubt-vault': {
    title: 'Live Doubt Clearing + Post-Class Vault',
    badge: 'Zero Backlogs',
    steps: [
      { label: 'Raise Hand / Unmute Mid-Class: Ask freely with zero hesitation', mark: 'Instant' },
      { label: 'Snap & Share Notebook Photo: Tutor spots calculation errors live', mark: '1-on-1' },
      { label: 'Annotated Class PDF + Formula Sheet: Uploaded right after class', mark: 'Included' },
      { label: 'Live Revision & Recap Drills: Clarify tough chapters before pre-boards', mark: 'Live Only' }
    ],
    takeaway:
      'ClassSpark Tip: Because our mentors are current B.Tech students, asking doubts feels like studying with a smart older sibling.'
  }
};

document.addEventListener('DOMContentLoaded', () => {
  applySiteConfig();
  initNavigation();
  initSubjectTabs();
  initLiveFeatureSwitcher();
  initPlanSelection();
  initEnrollForm();
  initFaqAccordion();
});

function buildWhatsAppUrl(text) {
  return `https://wa.me/${SITE_CONFIG.whatsappDigits}?text=${encodeURIComponent(text)}`;
}

function applySiteConfig() {
  const phoneTargets = ['displayPhone', 'footerPhone'];
  phoneTargets.forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.textContent = SITE_CONFIG.phoneDisplay;
  });

  const waDefaultUrl = buildWhatsAppUrl(
    'Hi The ClassSpark! I want to know more about the Class 10 Board Exams 2027 online batches.'
  );

  const waLink = document.getElementById('whatsappQuickLink');
  if (waLink) waLink.href = waDefaultUrl;

  const footerPhone = document.getElementById('footerPhone');
  if (footerPhone && footerPhone.tagName === 'A') {
    footerPhone.href = waDefaultUrl;
  }

  const callLink = document.getElementById('callQuickLink');
  if (callLink) {
    callLink.href = `tel:+${SITE_CONFIG.whatsappDigits}`;
  }
}

function initNavigation() {
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');
  if (!menuToggle || !navLinks) return;

  menuToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

function initSubjectTabs() {
  const tabs = document.querySelectorAll('.subject-tab');
  const panel = document.getElementById('subjectPanel');
  if (!tabs.length || !panel) return;

  const renderSubject = (key) => {
    const data = SUBJECT_DATA[key];
    const subjectLabel = SUBJECT_NAMES[key];
    if (!data || !subjectLabel) return;

    panel.innerHTML = `
      <div class="subject-panel-grid">
        <div>
          <div class="subject-meta-row">
            <span class="subject-tag">${data.tag}</span>
          </div>
          <h3>${data.title}</h3>
          <p class="subject-summary">${data.summary}</p>
          <ul class="chapter-list">
            ${data.chapters.map((ch) => `<li>${ch}</li>`).join('')}
          </ul>
          <div class="subject-panel-actions">
            <button type="button" class="btn btn-outline btn-sm" id="subjectSingleBtn">
              Enroll in ${subjectLabel} (₹799) →
            </button>
            <button type="button" class="btn btn-primary btn-sm" id="subjectComboBtn">
              Whole 4-Subject Combo (₹1,999)
            </button>
          </div>
        </div>
        <aside class="mentor-tip-box">
          <h4>💡 B.Tech Mentor Board Tip</h4>
          <p>${data.mentorTip}</p>
          <div class="concept-card">
            <span class="concept-label">${data.conceptLabel}</span>
            <div class="concept-formula">${data.conceptFormula}</div>
            <div class="concept-note">${data.conceptNote}</div>
          </div>
        </aside>
      </div>
    `;

    const singleBtn = document.getElementById('subjectSingleBtn');
    const comboBtn = document.getElementById('subjectComboBtn');

    if (singleBtn) {
      singleBtn.addEventListener('click', () => {
        applyPlanSelection('individual', subjectLabel, true);
      });
    }
    if (comboBtn) {
      comboBtn.addEventListener('click', () => {
        applyPlanSelection('combo', null, true);
      });
    }
  };

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      tabs.forEach((t) => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');
      renderSubject(tab.dataset.subject);
    });
  });

  renderSubject('physics');
}

function initLiveFeatureSwitcher() {
  const buttons = document.querySelectorAll('.feature-btn');
  const previewCard = document.getElementById('livePreviewCard');
  if (!buttons.length || !previewCard) return;

  const renderFeature = (key) => {
    const data = LIVE_FEATURES[key];
    if (!data) return;

    previewCard.innerHTML = `
      <div class="preview-header">
        <h3>${data.title}</h3>
        <span class="preview-badge">${data.badge}</span>
      </div>
      <div class="step-list">
        ${data.steps
          .map(
            (s) => `
          <div class="step-row">
            <span>${s.label}</span>
            <span class="step-mark">${s.mark}</span>
          </div>`
          )
          .join('')}
      </div>
      <div class="preview-takeaway">${data.takeaway}</div>
    `;
  };

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      buttons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderFeature(btn.dataset.feature);
    });
  });

  renderFeature('answer-writing');
}

const SUBJECT_PRICE = 799;
const COMBO_PRICE = 1999;

function formatINR(amount) {
  return `₹${amount.toLocaleString('en-IN')}`;
}

function getCustomSubjects() {
  return Array.from(
    document.querySelectorAll('#customSubjectCheckboxes input[name="customSubjects"]:checked')
  ).map((cb) => cb.value);
}

function getSelectedPlanDetails() {
  const planInput = document.querySelector('input[name="planType"]:checked');
  const plan = planInput ? planInput.value : 'combo';

  if (plan === 'individual') {
    const chosen = getCustomSubjects();
    const total = chosen.length * SUBJECT_PRICE;
    if (total > COMBO_PRICE) {
      return {
        plan: 'combo',
        planLabel: 'Whole 4-Subject Combo',
        price: formatINR(COMBO_PRICE),
        subjectsText: 'All 4 Subjects (Physics, Chemistry, Maths, Biology)',
        selectedCount: 4
      };
    }

    const labelSubjects = chosen.join(' & ');
    return {
      plan: 'individual',
      planLabel:
        chosen.length === 1
          ? `Individual Subject — ${chosen[0]}`
          : `${chosen.length} Subjects — ${chosen.join(', ')}`,
      price: formatINR(total),
      subjectsText: chosen.length > 0 ? chosen.join(', ') : '',
      buttonSubjectText: chosen.length > 0 ? labelSubjects : 'Select Subject',
      selectedCount: chosen.length
    };
  }

  return {
    plan: 'combo',
    planLabel: 'Whole 4-Subject Combo',
    price: formatINR(COMBO_PRICE),
    subjectsText: 'All 4 Subjects (Physics, Chemistry, Maths, Biology)',
    selectedCount: 4
  };
}

function syncPlanUI(autoUpgradeFromCount) {
  const comboBox = document.getElementById('comboSubjectsBox');
  const individualBox = document.getElementById('individualSubjectBox');
  const submitBtn = document.getElementById('enrollSubmitBtn');
  const priceChip = document.getElementById('livePriceChip');
  const autoNotice = document.getElementById('autoUpgradeNotice');
  const details = getSelectedPlanDetails();

  if (comboBox && individualBox) {
    const isIndividual = details.plan === 'individual';
    comboBox.hidden = isIndividual;
    individualBox.hidden = !isIndividual;
  }

  if (autoNotice) {
    if (autoUpgradeFromCount && autoUpgradeFromCount * SUBJECT_PRICE > COMBO_PRICE) {
      autoNotice.textContent = `⚡ ${autoUpgradeFromCount} subjects would cost ${formatINR(
        autoUpgradeFromCount * SUBJECT_PRICE
      )} (> ₹1,999), so we automatically switched you to the Whole 4-Subject Combo for ₹1,999!`;
      autoNotice.hidden = false;
    } else if (details.plan === 'individual') {
      autoNotice.hidden = true;
    }
  }

  if (priceChip) {
    priceChip.textContent = `Total: ${details.price}`;
  }

  if (submitBtn) {
    if (details.plan === 'individual') {
      submitBtn.textContent =
        details.selectedCount > 0
          ? `Continue to WhatsApp — ${details.buttonSubjectText} (${details.price}) →`
          : 'Select at least 1 subject →';
    } else {
      submitBtn.textContent = `Continue to WhatsApp — Whole Combo (${details.price}) →`;
    }
  }
}

function applyPlanSelection(plan, subjectName, shouldScroll) {
  const form = document.getElementById('enrollForm');
  const successBox = document.getElementById('formSuccess');
  const enrollSection = document.getElementById('enroll');
  const planRadio = document.querySelector(`input[name="planType"][value="${plan}"]`);
  const autoNotice = document.getElementById('autoUpgradeNotice');

  if (form && successBox) {
    form.hidden = false;
    successBox.hidden = true;
  }

  if (autoNotice) {
    autoNotice.hidden = true;
  }

  if (planRadio) {
    planRadio.checked = true;
  }

  if (subjectName) {
    const checkboxes = document.querySelectorAll('#customSubjectCheckboxes input[name="customSubjects"]');
    checkboxes.forEach((cb) => {
      cb.checked = cb.value === subjectName;
    });
  }

  syncPlanUI();

  if (shouldScroll && enrollSection) {
    enrollSection.scrollIntoView({ behavior: 'smooth' });
    const nameInput = document.getElementById('studentName');
    if (nameInput) {
      setTimeout(() => nameInput.focus(), 450);
    }
  }
}

function initPlanSelection() {
  const planRadios = document.querySelectorAll('input[name="planType"]');
  const subjectCheckboxes = Array.from(
    document.querySelectorAll('#customSubjectCheckboxes input[name="customSubjects"]')
  );
  const cardButtons = document.querySelectorAll('.select-plan-btn');

  planRadios.forEach((radio) => {
    radio.addEventListener('change', () => {
      const autoNotice = document.getElementById('autoUpgradeNotice');
      if (autoNotice) autoNotice.hidden = true;

      if (radio.value === 'individual' && getCustomSubjects().length === 0) {
        if (subjectCheckboxes[0]) subjectCheckboxes[0].checked = true;
      }
      syncPlanUI();
    });
  });

  subjectCheckboxes.forEach((cb) => {
    cb.addEventListener('change', () => {
      const chosen = getCustomSubjects();
      const rawTotal = chosen.length * SUBJECT_PRICE;

      if (rawTotal > COMBO_PRICE) {
        // Restore the just-checked box off so if user switches back to 1-2 subjects they stay at 2
        cb.checked = false;
        const comboRadio = document.querySelector('input[name="planType"][value="combo"]');
        if (comboRadio) comboRadio.checked = true;
        syncPlanUI(chosen.length);
        return;
      }

      syncPlanUI();
    });
  });

  cardButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const chosenPlan = btn.dataset.plan === 'individual' ? 'individual' : 'combo';
      applyPlanSelection(chosenPlan, null, true);
    });
  });

  syncPlanUI();
}

function initEnrollForm() {
  const form = document.getElementById('enrollForm');
  const successBox = document.getElementById('formSuccess');
  const errorBox = document.getElementById('formError');
  const summaryEl = document.getElementById('successSummary');
  const whatsappBtn = document.getElementById('whatsappDirectBtn');
  const resetBtn = document.getElementById('resetFormBtn');
  if (!form || !successBox || !errorBox) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    errorBox.hidden = true;

    const name = document.getElementById('studentName').value.trim();
    const phoneRaw = document.getElementById('phoneInput').value.replace(/\D/g, '');
    const board = 'CBSE Class 10';

    if (name.length < 2) {
      errorBox.textContent = 'Please enter the student’s name.';
      errorBox.hidden = false;
      return;
    }

    if (phoneRaw.length < 10) {
      errorBox.textContent = 'Please enter a valid 10-digit phone or WhatsApp number.';
      errorBox.hidden = false;
      return;
    }

    const details = getSelectedPlanDetails();
    if (details.plan === 'individual' && details.selectedCount === 0) {
      errorBox.textContent = 'Please select at least 1 subject (or switch to Whole Combo).';
      errorBox.hidden = false;
      return;
    }

    const batchInfo = '45-Day Crash Course • Starts 21 December (5 Days/Week, Mon–Fri)';
    const waUrl = buildWhatsAppUrl(
      `Hi The ClassSpark! I'd like to enroll / book a Free Demo.\n` +
        `• Student: ${name}\n` +
        `• Phone: ${phoneRaw}\n` +
        `• Board: ${board}\n` +
        `• Plan: ${details.planLabel} (${details.price})\n` +
        `• Subjects: ${details.subjectsText}\n` +
        `• Schedule: ${batchInfo}`
    );

    summaryEl.textContent = `Thanks, ${name}! Your request for ${board} — ${details.planLabel} (${details.price}) is ready. If WhatsApp didn’t open automatically, tap the button below.`;
    whatsappBtn.href = waUrl;

    form.hidden = true;
    successBox.hidden = false;

    window.open(waUrl, '_blank', 'noopener');
  });

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      form.hidden = false;
      successBox.hidden = true;
      syncPlanUI();
    });
  }
}

function initFaqAccordion() {
  const items = document.querySelectorAll('.faq-item');
  items.forEach((item) => {
    const btn = item.querySelector('.faq-question');
    if (!btn) return;

    btn.addEventListener('click', () => {
      const willOpen = !item.classList.contains('open');
      items.forEach((other) => {
        other.classList.remove('open');
        const otherBtn = other.querySelector('.faq-question');
        if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
      });
      if (willOpen) {
        item.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });
}
