/* ==========================================================================
   MADRASA AYESHA NISWAN TRUST, ONGOLE — Trilingual (Urdu / English / Telugu) & C-Panel Engine
   ========================================================================== */

const DEFAULT_MAN_DATA = {
  logo: 'assets/img/logo.jpg',
  qr: 'assets/img/logo.jpg',
  gateway: {
    razorpayKeyId: '',
    paymentLinkUrl: '',
    sbiAccountName: 'madrasa ayesha niswan trust',
    sbiAccountNumber: '37171798714',
    sbiIfsc: 'SBIN0008999',
    sbiBranch: 'Bapuji Market Complex, Ongole, AP',
    bomAccountName: 'Madrasa Ayesha Niswan Trust',
    bomAccountNumber: '60447909758',
    bomIfsc: 'MAHB0001527',
    bomBranch: 'Ongole Branch, Andhra Pradesh',
    upiNumber: '9440830783'
  },
  stats: {
    studentsCount: '80–100',
    teachersCount: '8 (5+3)',
    huffazCount: '27',
    singleSittingCount: '14'
  },
  notices: [
    {
      id: 'nt-1',
      date: '2026',
      titleUr: 'نئے تعلیمی سال کے لیے شعبہ مؤمنہ کورس، شعبہ حفظ قرآن کریم، شعبہ تصحیح اور شعبہ معلمہ کورس میں داخلے جاری ہیں',
      titleEn: 'Admissions Open for Mominah Course, Hifz-ul-Quran, Tashih & Muallimah Course (Day Scholars, Ongole)',
      titleTe: 'మోమినా కోర్సు, హిఫ్జ్-ఉల్-ఖురాన్, తస్హీహ్ మరియు ముఅల్లిమా కోర్సులలో ప్రవేశాలు ప్రారంభమయ్యాయి'
    },
    {
      id: 'nt-2',
      date: '2026',
      titleUr: 'الحمدللہ! اب تک ۲۷ طالبات حافظہ قرآن بن چکی ہیں جن میں سے ۱۴ طالبات نے ایک ہی نشست میں مکمل قرآن کریم سنانے کی سعادت حاصل کی ہے',
      titleEn: 'Alhamdulillah! 27 Girl Students have become Hafiza-e-Quran, including 14 who recited the entire Quran in a single sitting',
      titleTe: 'అల్హమ్దులిల్లాహ్! ఇప్పటివరకు 27 మంది విద్యార్థినులు హాఫిజా అయ్యారు, వీరిలో 14 మంది ఒకే సిట్టింగ్‌లో పూర్తి ఖురాన్ వినిపించారు'
    }
  ],
  photos: [
    {
      id: 'p-1',
      imageUrl: 'assets/img/banner-trilingual.jpg',
      captionUr: 'مدرسہ عائشہ نسوان ٹرسٹ، پرکاشم کالونی، اسلام پیٹ ایکسٹینشن، اونگول (آندھرا پردیش)',
      captionEn: 'Madrasa Ayesha Niswan Trust — Prakasham Colony, Islampet Extension, Ongole (Reg. 135/2017)',
      captionTe: 'మద్రస ఆయిషా నిస్వాన్ ట్రస్ట్ — ప్రకాశం కాలనీ, ఇస్లాంపేట్, ఒంగోలు'
    },
    {
      id: 'p-2',
      imageUrl: 'assets/img/logo.jpg',
      captionUr: 'رسمی مونوگرام و خطاطی لوگو — مدرسہ عائشہ نسوان ٹرسٹ، اونگول',
      captionEn: 'Official Calligraphic Emblem — Madrasa Ayesha Niswan Trust, Ongole',
      captionTe: 'అధికారిక లోగో — మద్రస ఆయిషా నిస్వాన్ ట్రస్ట్, ఒంగోలు'
    },
    {
      id: 'p-3',
      imageUrl: 'assets/img/calligraphy-title.png',
      captionUr: 'مدرسہ عائشہ نسوان اونگول ٹرسٹ — خطاطی طغریٰ',
      captionEn: 'Urdu Calligraphic Tughra — Madrasa Ayesha Niswan Ongole Trust',
      captionTe: 'ఉర్దూ కాలిగ్రఫీ — మద్రస ఆయిషా నిస్వాన్ ఒంగోలు ట్రస్ట్'
    }
  ]
};

async function fetchManData() { return DEFAULT_MAN_DATA; }

function setManLang(lang) {
  if (!['ur', 'en', 'te'].includes(lang)) lang = 'ur';
  try { localStorage.setItem('man_lang', lang); } catch {}
  document.body.setAttribute('data-lang', lang);
  document.documentElement.setAttribute('lang', lang);
  document.documentElement.setAttribute('dir', lang === 'ur' ? 'rtl' : 'ltr');
  document.querySelectorAll('.lang-toggle-3 button').forEach(b => b.classList.toggle('active', b.dataset.lang === lang));
}

function toggleWaDropdown(e) {
  if (e) e.stopPropagation();
  const m = document.getElementById('waDropdownMenu');
  if (m) m.classList.toggle('open');
}

document.addEventListener('DOMContentLoaded', async function() {
  document.addEventListener('click', e => {
    const w = document.querySelector('.wa-dropdown-wrap');
    const m = document.getElementById('waDropdownMenu');
    if (m && w && !w.contains(e.target)) m.classList.remove('open');
  });

  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      const open = navLinks.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  let savedLang = 'ur';
  try { savedLang = localStorage.getItem('man_lang') || 'ur'; } catch {}
  setManLang(savedLang);

  const current = document.body.dataset.page;
  const currentPath = new URL(current ? current + '/' : './', document.baseURI).pathname;
  document.querySelectorAll('.nav-links a').forEach(a => {
    if (new URL(a.href).pathname === currentPath) {
      a.classList.add('active');
      a.setAttribute('aria-current', 'page');
    }
  });

  document.querySelectorAll('.copy-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      navigator.clipboard.writeText(btn.dataset.copy).then(() => {
        const o = btn.textContent;
        btn.textContent = 'Copied!';
        setTimeout(() => btn.textContent = o, 1800);
      });
    });
  });

  document.querySelectorAll('.preset-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.preset-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const inp = document.getElementById('gwAmountInput');
      if (inp) inp.value = btn.dataset.amt;
    });
  });

  const cms = await fetchManData();
  if (cms.logo) document.querySelectorAll('.man-logo-img').forEach(img => { img.src = cms.logo; });
  if (cms.qr) document.querySelectorAll('.man-qr-img').forEach(img => { img.src = cms.qr; });

  if (cms.stats) {
    const sMap = {
      statStudentsCount: cms.stats.studentsCount,
      statTeachersCount: cms.stats.teachersCount,
      statHuffazCount: cms.stats.huffazCount,
      statSingleSitting: cms.stats.singleSittingCount
    };
    Object.entries(sMap).forEach(([id, val]) => {
      const el = document.getElementById(id);
      if (el && val) el.textContent = val;
    });
  }

  if (cms.gateway) {
    const gMap = {
      sbiAccNameVal: cms.gateway.sbiAccountName,
      sbiAccNoVal: cms.gateway.sbiAccountNumber,
      sbiIfscVal: cms.gateway.sbiIfsc,
      sbiBranchVal: cms.gateway.sbiBranch,
      bomAccNameVal: cms.gateway.bomAccountName,
      bomAccNoVal: cms.gateway.bomAccountNumber,
      bomIfscVal: cms.gateway.bomIfsc,
      bomBranchVal: cms.gateway.bomBranch,
      upiNumberVal: cms.gateway.upiNumber
    };
    Object.entries(gMap).forEach(([id, val]) => {
      const el = document.getElementById(id);
      if (el && val) el.textContent = val;
    });
  }

  const noticesBox = document.getElementById('liveNoticesList');
  if (noticesBox && Array.isArray(cms.notices)) {
    noticesBox.innerHTML = cms.notices.map(n => `
      <div class="notice-bar">
        <div style="font-size:.76rem;color:var(--gold-dark);font-weight:700;">📢 ${n.date || '2026'}</div>
        <div style="font-weight:700;color:var(--green-deep);">
          <span class="ur">${n.titleUr || n.titleEn}</span>
          <span class="en">${n.titleEn}</span>
          <span class="te">${n.titleTe || n.titleEn}</span>
        </div>
      </div>`).join('');
  }

  const lightbox = document.getElementById('lightbox');
  const lbImg = lightbox ? lightbox.querySelector('img') : null;
  if (lightbox) {
    lightbox.addEventListener('click', e => {
      if (e.target === lightbox || e.target.classList.contains('lightbox-close')) lightbox.classList.remove('open');
    });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') lightbox.classList.remove('open'); });
  }

  const photos = Array.isArray(cms.photos) ? cms.photos : [];
  document.querySelectorAll('.dynamic-photos-container').forEach(container => {
    container.innerHTML = photos.map(p => `
      <div class="gallery-card">
        <img src="${p.imageUrl}" alt="${p.captionEn}" style="object-fit:contain;background:#fff;padding:8px;" loading="lazy">
        <div class="gallery-cap">
          <span class="ur">${p.captionUr || p.captionEn}</span>
          <span class="en">${p.captionEn}</span>
          <span class="te">${p.captionTe || p.captionEn}</span>
        </div>
      </div>`).join('');
  });

  if (lightbox && lbImg) {
    document.querySelectorAll('.gallery-card').forEach(card => {
      card.onclick = () => {
        const img = card.querySelector('img');
        if (img) { lbImg.src = img.src; lightbox.classList.add('open'); }
      };
    });
  }


  // GitHub Pages is static. Forms build a local, editable preview. Nothing is
  // posted, stored, or sent until the visitor chooses to continue to WhatsApp.
  const officeWhatsApp = '919440830783';
  const labels = {
    en: ['Review your message. Nothing has been sent.', 'Open WhatsApp draft'],
    ur: ['اپنے پیغام کا جائزہ لیں۔ ابھی کچھ نہیں بھیجا گیا۔', 'واٹس ایپ مسودہ کھولیں'],
    te: ['మీ సందేశాన్ని పరిశీలించండి. ఇంకా ఏదీ పంపలేదు.', 'వాట్సాప్ ముసాయిదా తెరవండి']
  };
  const connectDraft = (id, statusId, title, fields) => {
    const form = document.getElementById(id);
    if (!form) return;
    form.hidden = false;
    form.addEventListener('submit', e => {
      e.preventDefault();
      const data = new FormData(form);
      const message = [title, ...fields.map(([label, get]) => [label, get(data)])
        .filter(([, value]) => String(value ?? '').trim())
        .map(([label, value]) => label + ': ' + value)].join('\n');
      const status = document.getElementById(statusId);
      const [review, proceed] = labels[document.body.dataset.lang] || labels.en;
      const input = document.createElement('textarea');
      input.rows = 6;
      input.maxLength = 1400;
      input.value = message;
      input.setAttribute('aria-label', review);
      input.style.cssText = 'display:block;width:100%;min-height:115px;margin:.75rem 0';
      const link = document.createElement('a');
      link.className = 'btn btn-primary';
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.textContent = proceed;
      const update = () => { link.href = 'https://wa.me/' + officeWhatsApp + '?text=' + encodeURIComponent(input.value); };
      input.addEventListener('input', update);
      update();
      status.replaceChildren(document.createTextNode(review), input, link);
      status.style.display = 'block';
      status.scrollIntoView({block:'nearest'});
      input.focus();
    });
  };
  const val = id => data => data.get(id);
  connectDraft('admissionForm', 'admSuccess', 'Admissions enquiry | Madrasa Ayesha Niswan Trust',
    [['Student',val('student_name')],['Guardian',val('guardian_name')],['Programme',val('course')],
     ['Phone',val('phone')],['Address',val('address')]]);
  const field = id => () => document.getElementById(id)?.value;
  connectDraft('gatewayDonateForm', 'gwStatusBox', 'Donation enquiry | Madrasa Ayesha Niswan Trust',
    [['Donor',field('gwDonorName')],['Phone',field('gwDonorPhone')],['Purpose',field('gwDonationHead')],
     ['Proposed amount (INR)',field('gwAmountInput')]]);
});
