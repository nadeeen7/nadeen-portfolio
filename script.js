/* ==========================================================================
   NADEEN A N — PORTFOLIO TELEMETRY & INTERACTIVE LOGIC
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initUTCClock();
  initMobileNav();
  initSkillsFilter();
  initModals();
  initContactForm();
  initScrollSpy();
  initResumeButton();
});

/* --------------------------------------------------------------------------
   1. Live UTC Clock
   -------------------------------------------------------------------------- */
function initUTCClock() {
  const clockEl = document.getElementById('utc-clock');
  if (!clockEl) return;

  function updateClock() {
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');
    clockEl.innerHTML = `<i class="fa-regular fa-clock"></i> ${hours}:${minutes}:${seconds}`;
  }

  updateClock();
  setInterval(updateClock, 1000);
}

/* --------------------------------------------------------------------------
   2. Mobile Navigation Toggle
   -------------------------------------------------------------------------- */
function initMobileNav() {
  const toggleBtn = document.getElementById('nav-toggle');
  const navLinks = document.getElementById('nav-links');

  if (!toggleBtn || !navLinks) return;

  toggleBtn.addEventListener('click', () => {
    navLinks.classList.toggle('mobile-active');
  });

  // Close menu on link click
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('mobile-active');
    });
  });
}

/* --------------------------------------------------------------------------
   3. Interactive Hero Terminal Command Processor
   -------------------------------------------------------------------------- */
const termCommands = {
  whoami: `Nadeen A N — BCA Student (2023–2026) specializing in Defensive Security (SOC / Blue Team), SIEM Monitoring & Networking based in Kochi, Kerala.`,
  skills: `Defensive Sec: SIEM Concepts, Log Analysis, Threat Detection, Incident Response | Networking: IP, DNS, HTTP/S, TCP/UDP | Systems: Linux CLI | Dev: Python | Offensive Sec: Supporting Knowledge`,
  projects: `[01] SentinelSIEM (Real-Time SIEM Platform) | [02] LearnLens (AI Attention Detector) | [03] BloodLink (Blood Donor Finder) | [04] Virtual Treasure Hunt`,
  contact: `Email: nadeen0x@gmail.com | LinkedIn: linkedin.com/in/nadeen07 | GitHub: github.com/nadeeen7`,
  clear: ''
};

window.runTermCmd = function (cmdKey) {
  const outputEl = document.getElementById('terminal-output');
  const cursorLine = document.getElementById('terminal-cursor-line');
  if (!outputEl) return;

  if (cmdKey === 'clear') {
    outputEl.innerHTML = `
      <div class="terminal-line">
        <span class="t-prompt">▶</span> <span class="t-cmd">whoami</span>
      </div>
      <div class="terminal-res text-green font-bold">Nadeen A N</div>
      
      <div class="terminal-line mt-3">
        <span class="t-prompt">▶</span> <span class="t-cmd">cat role.txt</span>
      </div>
      <div class="terminal-res text-light-gray font-mono">
        BCA Student (2023-2026) | Al-Ameen College / MG University<br>
        Focus: Blue Team Ops, SIEM Monitoring & Incident Response
      </div>

      <div class="terminal-line mt-3">
        <span class="t-prompt">▶</span> <span class="t-cmd">ls -la projects/</span>
      </div>
      <div class="terminal-res font-mono">
        <span class="text-green font-bold">SentinelSIEM/</span> &nbsp;&nbsp;<span class="text-green font-bold">LearnLens/</span> &nbsp;&nbsp;<span class="text-green font-bold">BloodLink/</span> &nbsp;&nbsp;<span class="text-green font-bold">VirtualTreasureHunt/</span>
      </div>

      <div class="terminal-line mt-3">
        <span class="t-prompt">▶</span> <span class="t-cmd">cat stats.json</span>
      </div>
      <div class="terminal-res font-mono">
        <span class="t-brace">{</span><br>
        &nbsp;&nbsp;<span class="t-key">total_projects:</span> <span class="t-val-green">"4 (1 In Progress)"</span>,<br>
        &nbsp;&nbsp;<span class="t-key">education:</span> <span class="t-val-green">"BCA '26 (6.28 CGPA)"</span>,<br>
        &nbsp;&nbsp;<span class="t-key">hsc_score:</span> <span class="t-val-green">"89%"</span>,<br>
        &nbsp;&nbsp;<span class="t-key">location:</span> <span class="t-val-green">"Kochi, Kerala, IN"</span><br>
        <span class="t-brace">}</span>
      </div>

      <div class="terminal-line mt-3" id="terminal-cursor-line">
        <span class="t-prompt">▶</span> <span class="t-cmd">./run_monitoring.sh</span><span class="t-cursor">_</span>
      </div>
    `;
    return;
  }

  const responseText = termCommands[cmdKey] || `Command not recognized: ${cmdKey}`;

  // Create output block
  const lineDiv = document.createElement('div');
  lineDiv.className = 'terminal-line mt-2';
  lineDiv.innerHTML = `<span class="t-prompt">▶</span> <span class="t-cmd">${cmdKey}</span>`;

  const resDiv = document.createElement('div');
  resDiv.className = 'terminal-res text-green';
  resDiv.innerText = responseText;

  if (cursorLine) {
    outputEl.insertBefore(lineDiv, cursorLine);
    outputEl.insertBefore(resDiv, cursorLine);
  } else {
    outputEl.appendChild(lineDiv);
    outputEl.appendChild(resDiv);
  }

  outputEl.scrollTop = outputEl.scrollHeight;
};

/* --------------------------------------------------------------------------
   4. Security Audit Skills Filter Matrix
   -------------------------------------------------------------------------- */
function initSkillsFilter() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const skillCards = document.querySelectorAll('.skill-card');

  if (!filterBtns.length) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Remove active class from all
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterVal = btn.getAttribute('data-filter');

      skillCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filterVal === 'all' || category === filterVal) {
          card.style.display = 'block';
          card.style.opacity = '1';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

/* --------------------------------------------------------------------------
   5. Case File Deep Dive Modals
   -------------------------------------------------------------------------- */
function initModals() {
  const modalTriggers = document.querySelectorAll('.modal-trigger');
  const modalCloses = document.querySelectorAll('.modal-close');
  const overlays = document.querySelectorAll('.modal-overlay');

  modalTriggers.forEach(trigger => {
    trigger.addEventListener('click', () => {
      const modalId = trigger.getAttribute('data-modal');
      const targetModal = document.getElementById(modalId);
      if (targetModal) {
        targetModal.classList.add('active');
        document.body.style.overflow = 'hidden';
      }
    });
  });

  function closeModal(overlay) {
    overlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  modalCloses.forEach(btn => {
    btn.addEventListener('click', () => {
      const overlay = btn.closest('.modal-overlay');
      if (overlay) closeModal(overlay);
    });
  });

  overlays.forEach(overlay => {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) {
        closeModal(overlay);
      }
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      overlays.forEach(overlay => closeModal(overlay));
    }
  });
}

/* --------------------------------------------------------------------------
   6. Contact Dispatch Form Simulator
   -------------------------------------------------------------------------- */
function initContactForm() {
  const form = document.getElementById('contact-form');
  const toast = document.getElementById('form-toast');
  const toastText = document.getElementById('toast-text');

  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('form-name').value.trim();
    const email = document.getElementById('form-email').value.trim();
    const message = document.getElementById('form-message').value.trim();

    if (!name || !email || !message) {
      alert('Please complete all required fields (*)');
      return;
    }

    // Feedback Toast Simulation & Mailto trigger
    if (toast && toastText) {
      toastText.innerText = `Dispatch initialized! Thank you ${name}. Opening mail client for nadeen0x@gmail.com...`;
      toast.classList.remove('hidden');

      // Open mailto link with prefilled parameters
      setTimeout(() => {
        window.location.href = `mailto:nadeen0x@gmail.com?subject=Contact%20from%20${encodeURIComponent(name)}&body=${encodeURIComponent(message)}`;
      }, 800);

      form.reset();

      setTimeout(() => {
        toast.classList.add('hidden');
      }, 6000);
    }
  });
}

/* --------------------------------------------------------------------------
   7. Scroll Spy Navigation Highlight
   -------------------------------------------------------------------------- */
function initScrollSpy() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    let current = '';
    const scrollPosition = window.scrollY + 200;

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });
}

/* --------------------------------------------------------------------------
   8. Resume Metadata Action Button
   -------------------------------------------------------------------------- */
function initResumeButton() {
  const btn = document.getElementById('download-cv-btn');
  if (!btn) return;

  btn.addEventListener('click', () => {
    if (confirm(`[ RESUME METADATA ]\nCandidate: Nadeen A N\nDegree: BCA (2023-2026) - MG University\nLocation: Kochi, Kerala, IN\nEmail: nadeen0x@gmail.com\n\nWould you like to email Nadeen directly for an official CV copy?`)) {
      window.location.href = `mailto:nadeen0x@gmail.com?subject=Request%20for%20Resume%20-%20Nadeen%20A%20N`;
    }
  });
}
