/**
 * MAKSYM BLEIBTGLEICH — GRAPHIC DESIGN & ART DIRECTION PORTFOLIO
 * Core JavaScript Engine & Interactive Systems
 */

document.addEventListener('DOMContentLoaded', () => {

  // =========================================================================
  // 01. Case Study Data Repository
  // =========================================================================
  const CASE_STUDIES = {
    aura: {
      num: "01 / 06",
      title: "AURA Identity & Systemic Stationery",
      client: "CLIENT: AURA ARCHITECTURE & DESIGN STUDIO",
      category: "BRAND IDENTITY",
      year: "2025",
      image: "assets/images/project_aura.jpg",
      brief: "AURA Architecture required a monolithic visual identity system reflecting their philosophy of brutalist elegance and spatial minimalism. The brand needed to express structural weight while maintaining supreme clarity across digital touchpoints and tactile stationery.",
      strategy: "We built a rigid Swiss grid typographic system paired with custom grotesque letterforms. The physical brand application features blind debossed identity marks on 400gsm custom cotton stock, black wax seal matrices, and bespoke architectural drawing sleeves.",
      deliverables: [
        "Brand Identity Architecture & Strategy Manual",
        "Primary & Secondary Typographic Wordmarks",
        "Blind Debossed Stationery Suite & Business Cards",
        "Editorial Spatial Portfolios & Drawing Folios",
        "Environmental Signage & Studio Wayfinding System"
      ],
      typeDisplay: "Syne 800 / Custom Grotesque",
      typeBody: "Space Grotesk 400/500",
      typeMono: "JetBrains Mono 400",
      palette: [
        { name: "Raw Cotton", hex: "#F7F6F2" },
        { name: "Cast Concrete", hex: "#8A8A85" },
        { name: "Obsidian Ink", hex: "#111111" },
        { name: "Structural Carbon", hex: "#000000" }
      ],
      printProcess: "Blind Debossing + Letterpress + Foil Stamping",
      paperStock: "G.F Smith Extract Heavy Cotton 400gsm",
      finish: "Custom Die-Cut Edge + Matte Obsidian Seal"
    },
    monolith: {
      num: "02 / 06",
      title: "Monolith 027: Brutalist Systemic Order",
      client: "CLIENT: MONOLITH PRESS ZURICH",
      category: "EDITORIAL & PRINT",
      year: "2025",
      image: "assets/images/project_monolith.jpg",
      brief: "A monograph publication examining brutalist architectural monuments across Eastern Europe and Switzerland. The challenge was creating a book layout that mirrors the raw concrete textures and stark monumental scale of the physical structures.",
      strategy: "Constructed on an asymmetrical 12-column Swiss grid with oversized numeric indexing ('027') that cuts across the spine. We utilized dual-tone black and metallic silver inks on tactile uncoated Japanese paper.",
      deliverables: [
        "320-Page Hardcover Monograph Layout & Book Architecture",
        "Custom Typographic Grid Sheets & Modular Scale",
        "Duo-Tone Silver & Carbon Ink Curation",
        "Silkscreened Linen Slipcase Box Edition",
        "Exhibition Launch Collateral & Invitation Folio"
      ],
      typeDisplay: "Neue Haas Grotesk Bold / Syne 900",
      typeBody: "Space Grotesk 400 Book",
      typeMono: "JetBrains Mono 500",
      palette: [
        { name: "Concrete Cream", hex: "#EDECE8" },
        { name: "Metallic Silver", hex: "#A8A9AD" },
        { name: "Charcoal Ash", hex: "#383838" },
        { name: "Deep Ingot", hex: "#0A0A0A" }
      ],
      printProcess: "Offset Lithography (5-Color with Metallic Silver)",
      paperStock: "Fedrigoni Arena Natural Rough 140gsm",
      finish: "Hardcover Open-Spine Swiss Binding + Cloth Spine"
    },
    cyberia: {
      num: "03 / 06",
      title: "Cyberia: Obsidian Chrome Dimensions",
      client: "CLIENT: CYBERIA LABS TOKYO",
      category: "3D & SPATIAL",
      year: "2026",
      image: "assets/images/project_cyberia.jpg",
      brief: "Cyberia Labs required a visionary 3D key visual system and spatial design language for their generative synthetic intelligence network. The identity needed to feel fluid yet razor-sharp.",
      strategy: "Engineered in Cinema 4D and Octane Render using procedural chromatic dispersion, mirror obsidian geometry, and zero-gravity liquid physics. The 3D assets dynamically adapt across virtual environments and digital billboards.",
      deliverables: [
        "Hero 3D Key Visual Sculpture Library (8K Renders)",
        "Kinetic Generative Loop Animations (60fps ProRes)",
        "Spatial Billboard & Immersion Display Formats",
        "Interactive WebGL Asset Suite & Texture Maps",
        "Brand Guidelines for Generative Spatial Typography"
      ],
      typeDisplay: "Space Grotesk 700 / Syne 800",
      typeBody: "Inter Tight / Space Grotesk 400",
      typeMono: "JetBrains Mono 400",
      palette: [
        { name: "Liquid Mercury", hex: "#E6E8ED" },
        { name: "Prism Cyan", hex: "#6DF0EE" },
        { name: "Chrome Dark", hex: "#2A2E35" },
        { name: "Obsidian Void", hex: "#060709" }
      ],
      printProcess: "Digital Spatial Renders + High-Gloss Chromatic UV",
      paperStock: "Reflective Mirri H Metallic Board 380gsm",
      finish: "Holographic Foil Lamination"
    },
    vapor: {
      num: "04 / 06",
      title: "Vapor & Stone: Tactile Scent Packaging",
      client: "CLIENT: VAPOR & STONE BOTANICALS (SCOTLAND)",
      category: "PACKAGING",
      year: "2024",
      image: "assets/images/project_vapor.jpg",
      brief: "High-end botanical fragrance house Vapor & Stone needed an unboxing experience and bottle system conveying volcanic mineral notes and ancient botanical distillations.",
      strategy: "Created an austere, tactile monolith box made from FSC-certified dark slate paperboard with blind debossed serif and sans-serif typographic harmony. Paired with frosted obsidian glass flacons and magnetic bakelite caps.",
      deliverables: [
        "Monolithic Rigid Box Architecture & Unboxing Ritual",
        "Frosted Black Glass 100ml Bottle & Label System",
        "Secondary Outer Shipper & Blind Deboss Stamp Matrix",
        "Ingredient Storytelling Editorial Cards",
        "Retail Display Concrete Pedestal Systems"
      ],
      typeDisplay: "Editorial Serif / Syne 700",
      typeBody: "Space Grotesk 400",
      typeMono: "JetBrains Mono 400",
      palette: [
        { name: "Highland Mist", hex: "#D4D5D0" },
        { name: "Slate Mineral", hex: "#4A4C4F" },
        { name: "Peat Amber", hex: "#7A5C3C" },
        { name: "Obsidian Core", hex: "#121212" }
      ],
      printProcess: "Deep Blind Debossing + Matte Carbon Foil",
      paperStock: "Colorplan Slate & Pitch Black 350gsm",
      finish: "Soft-Touch Matte Lamination + Frosted Obsidian Glass"
    },
    syntax: {
      num: "05 / 06",
      title: "Syntax Error // Systemic Disorder Posters",
      client: "CLIENT: BASEL ART GALLERY EXHIBITION",
      category: "POSTER SYSTEMS",
      year: "2024",
      image: "assets/images/project_syntax.jpg",
      brief: "An exhibition poster campaign examining typographic corruption, code glitch aesthetics, and digital noise within institutional art gallery frameworks.",
      strategy: "Blended pure Swiss international typographic grids with harsh digital halftone screenings, barcode data strips, coordinate axes, and fractured letter structures.",
      deliverables: [
        "Set of 12 Silk-Screened Exhibition Posters (F4 Size)",
        "Gallery Catalog & Exhibition Guidebook",
        "Animated Street Billboards & Kinetic Subway Projections",
        "Limited-Edition Screenprinted Halftone Art Prints",
        "AR Interactive Poster Trigger Filter"
      ],
      typeDisplay: "Syne 900 Heavy / Space Grotesk",
      typeBody: "Space Grotesk 500",
      typeMono: "JetBrains Mono 600",
      palette: [
        { name: "Gallery White", hex: "#FFFFFF" },
        { name: "Halftone Silver", hex: "#888888" },
        { name: "Carbon Ink", hex: "#161616" },
        { name: "Laser Warning", hex: "#FF3300" }
      ],
      printProcess: "Hand Screenprinting (2-Pass Heavy Pigment Ink)",
      paperStock: "Munken Lynx Rough 300gsm",
      finish: "Raw Untreated Deckle Edge"
    },
    hyperobject: {
      num: "06 / 06",
      title: "Visual Architects: Digital Brand System",
      client: "CLIENT: HYPEROBJECT DIGITAL NETWORK",
      category: "BRAND IDENTITY & UI",
      year: "2025",
      image: "assets/images/project_hyperobject.jpg",
      brief: "Visual identity and design token architecture for a global digital engineering collective. Needed an identity system that bridges graphic design rigor with technical UI design precision.",
      strategy: "Created an architectural design system with wireframe wire-drawings, live coordinate badges, high-contrast dark mode typography, and modular data cards.",
      deliverables: [
        "Digital Design System & Figma Token Architecture",
        "Responsive Web Application Interface (Next.js/WebGL)",
        "Technical Typographic Iconography System",
        "Dark Mode / Light Mode Contrast Engine",
        "Developer Documentation & Component Library"
      ],
      typeDisplay: "Syne 800 / Space Grotesk 700",
      typeBody: "Space Grotesk 400",
      typeMono: "JetBrains Mono 400/500",
      palette: [
        { name: "Phosphor White", hex: "#F5F5F5" },
        { name: "Silver Metal", hex: "#A0A0A0" },
        { name: "Charcoal Surface", hex: "#1C1C1E" },
        { name: "Deep Console", hex: "#0A0A0B" }
      ],
      printProcess: "Digital Token Architecture + Screen Media Systems",
      paperStock: "Digital Display Color Gamut DCI-P3",
      finish: "Sub-pixel Font Rendering Engine"
    }
  };

  // =========================================================================
  // 02. Tactile Web Audio Synthesizer Engine
  // =========================================================================
  class AudioFX {
    constructor() {
      this.enabled = true;
      this.ctx = null;
    }

    init() {
      if (!this.ctx && (window.AudioContext || window.webkitAudioContext)) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        this.ctx = new AudioCtx();
      }
    }

    playClick(freq = 600, duration = 0.03, type = 'sine') {
      if (!this.enabled) return;
      this.init();
      if (!this.ctx) return;
      try {
        if (this.ctx.state === 'suspended') {
          this.ctx.resume();
        }
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(freq * 0.4, this.ctx.currentTime + duration);

        gain.gain.setValueAtTime(0.04, this.ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + duration);

        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start();
        osc.stop(this.ctx.currentTime + duration);
      } catch (e) {}
    }

    playToggle() {
      this.playClick(900, 0.04, 'triangle');
    }

    playOpen() {
      this.playClick(400, 0.08, 'sine');
    }
  }

  const audioFX = new AudioFX();

  // Sound Toggle Button
  const soundToggleBtn = document.getElementById('sound-toggle');
  const soundLabel = document.getElementById('sound-label');
  if (soundToggleBtn && soundLabel) {
    soundToggleBtn.addEventListener('click', () => {
      audioFX.enabled = !audioFX.enabled;
      if (audioFX.enabled) {
        audioFX.init();
        audioFX.playClick(800, 0.04);
        soundLabel.textContent = 'AUDIO: ON';
        soundToggleBtn.classList.remove('muted');
        showToast('Tactile audio feedback enabled');
      } else {
        soundLabel.textContent = 'AUDIO: OFF';
        soundToggleBtn.classList.add('muted');
        showToast('Tactile audio feedback disabled');
      }
    });
  }

  // =========================================================================
  // 03. Custom Cursor & Interactive Follower
  // =========================================================================
  const cursor = document.getElementById('custom-cursor');
  const follower = document.getElementById('cursor-follower');

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let followerX = mouseX;
  let followerY = mouseY;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;

    if (cursor) {
      cursor.style.transform = `translate(${mouseX}px, ${mouseY}px)`;
    }
  });

  function updateFollower() {
    followerX += (mouseX - followerX) * 0.15;
    followerY += (mouseY - followerY) * 0.15;

    if (follower) {
      follower.style.transform = `translate(${followerX}px, ${followerY}px)`;
    }
    requestAnimationFrame(updateFollower);
  }
  requestAnimationFrame(updateFollower);

  // Hover states on interactive elements
  const hoverTargets = document.querySelectorAll('a, button, input, select, textarea, .project-card, .list-row, .service-chip, .radio-card, .avatar-wrapper');
  hoverTargets.forEach(el => {
    el.addEventListener('mouseenter', () => {
      document.body.classList.add('cursor-hover');
      audioFX.playClick(1200, 0.015, 'sine');
    });
    el.addEventListener('mouseleave', () => {
      document.body.classList.remove('cursor-hover');
    });
  });

  // =========================================================================
  // 04. Hero Canvas Fluid Morphing Ribbon
  // =========================================================================
  const ribbonCanvas = document.getElementById('hero-ribbon-canvas');
  if (ribbonCanvas) {
    const ctx = ribbonCanvas.getContext('2d');
    let width, height;
    let time = 0;

    function resizeCanvas() {
      width = ribbonCanvas.width = ribbonCanvas.parentElement.offsetWidth;
      height = ribbonCanvas.height = ribbonCanvas.parentElement.offsetHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    function drawRibbon() {
      ctx.clearRect(0, 0, width, height);

      time += 0.008;

      const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
      const strokeColor = isDark ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.04)';
      const ribbonGrad = ctx.createLinearGradient(0, 0, width, height);

      if (isDark) {
        ribbonGrad.addColorStop(0, 'rgba(255, 255, 255, 0.02)');
        ribbonGrad.addColorStop(0.5, 'rgba(255, 77, 26, 0.06)');
        ribbonGrad.addColorStop(1, 'rgba(255, 255, 255, 0.02)');
      } else {
        ribbonGrad.addColorStop(0, 'rgba(0, 0, 0, 0.02)');
        ribbonGrad.addColorStop(0.5, 'rgba(0, 0, 0, 0.05)');
        ribbonGrad.addColorStop(1, 'rgba(0, 0, 0, 0.02)');
      }

      // Smooth multi-layered bezier fluid ribbon
      ctx.beginPath();
      const startX = -100;
      const startY = height * 0.25 + Math.sin(time * 0.7) * 40;
      
      const cp1X = width * 0.25 + Math.cos(time * 0.5) * 80;
      const cp1Y = height * 0.1 + Math.sin(time * 0.6) * 70;
      
      const cp2X = width * 0.65 + Math.sin(time * 0.8) * 100;
      const cp2Y = height * 0.55 + Math.cos(time * 0.5) * 80;
      
      const endX = width + 100;
      const endY = height * 0.75 + Math.sin(time * 0.9) * 60;

      ctx.moveTo(startX, startY);
      ctx.bezierCurveTo(cp1X, cp1Y, cp2X, cp2Y, endX, endY);
      ctx.lineTo(endX, endY + 180 + Math.sin(time) * 40);
      ctx.bezierCurveTo(cp2X, cp2Y + 220, cp1X, cp1Y + 180, startX, startY + 160);
      ctx.closePath();

      ctx.fillStyle = ribbonGrad;
      ctx.fill();

      // Subtle hairline boundary
      ctx.strokeStyle = strokeColor;
      ctx.lineWidth = 1;
      ctx.stroke();

      requestAnimationFrame(drawRibbon);
    }
    requestAnimationFrame(drawRibbon);
  }

  // =========================================================================
  // 05. Interactive Avatar Pupil Gaze Tracking
  // =========================================================================
  const leftPupil = document.getElementById('left-pupil');
  const rightPupil = document.getElementById('right-pupil');
  const avatarSvg = document.getElementById('avatar-svg');

  if (avatarSvg && leftPupil && rightPupil) {
    window.addEventListener('mousemove', (e) => {
      const rect = avatarSvg.getBoundingClientRect();
      const avatarCenterX = rect.left + rect.width / 2;
      const avatarCenterY = rect.top + rect.height / 2;

      const angle = Math.atan2(e.clientY - avatarCenterY, e.clientX - avatarCenterX);
      const maxDistance = 4.5;
      const dist = Math.min(maxDistance, Math.hypot(e.clientX - avatarCenterX, e.clientY - avatarCenterY) / 40);

      const offsetX = Math.cos(angle) * dist;
      const offsetY = Math.sin(angle) * dist;

      leftPupil.setAttribute('cx', 50 + offsetX);
      leftPupil.setAttribute('cy', 102 + offsetY);
      rightPupil.setAttribute('cx', 110 + offsetX);
      rightPupil.setAttribute('cy', 102 + offsetY);
    });
  }

  // =========================================================================
  // 06. 3D Perspective Card Tilt Physics
  // =========================================================================
  const tiltCards = document.querySelectorAll('[data-tilt]');
  tiltCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = ((y - centerY) / centerY) * -10;
      const rotateY = ((x - centerX) / centerX) * 10;

      card.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.02, 1.02, 1.02)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
    });
  });

  // =========================================================================
  // 07. Project Filtering & View Mode Switcher
  // =========================================================================
  const filterPills = document.querySelectorAll('.filter-pill');
  const projectCards = document.querySelectorAll('.project-card');
  const listRows = document.querySelectorAll('.list-row');

  filterPills.forEach(pill => {
    pill.addEventListener('click', () => {
      filterPills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      audioFX.playClick(750, 0.03);

      const filter = pill.getAttribute('data-filter');

      // Filter Grid Cards
      projectCards.forEach(card => {
        const cat = card.getAttribute('data-category');
        if (filter === 'all' || cat === filter) {
          card.style.display = 'flex';
          card.style.animation = 'fadeInCard 0.4s ease forwards';
        } else {
          card.style.display = 'none';
        }
      });

      // Filter List Rows
      listRows.forEach(row => {
        const cat = row.getAttribute('data-category');
        if (filter === 'all' || cat === filter) {
          row.style.display = 'grid';
        } else {
          row.style.display = 'none';
        }
      });
    });
  });

  // View Mode: Grid vs List
  const btnViewGrid = document.getElementById('btn-view-grid');
  const btnViewList = document.getElementById('btn-view-list');
  const worksGrid = document.getElementById('works-grid');
  const worksList = document.getElementById('works-list');

  if (btnViewGrid && btnViewList && worksGrid && worksList) {
    btnViewGrid.addEventListener('click', () => {
      btnViewGrid.classList.add('active');
      btnViewList.classList.remove('active');
      worksGrid.style.display = 'grid';
      worksList.style.display = 'none';
      audioFX.playToggle();
    });

    btnViewList.addEventListener('click', () => {
      btnViewList.classList.add('active');
      btnViewGrid.classList.remove('active');
      worksGrid.style.display = 'none';
      worksList.style.display = 'block';
      audioFX.playToggle();
    });
  }

  // Floating Image Cursor Preview for List View
  const hoverPreview = document.getElementById('hover-preview');
  const hoverPreviewImg = document.getElementById('hover-preview-img');

  listRows.forEach(row => {
    row.addEventListener('mouseenter', () => {
      const imgSrc = row.getAttribute('data-preview');
      if (hoverPreview && hoverPreviewImg && imgSrc) {
        hoverPreviewImg.src = imgSrc;
        hoverPreview.classList.add('active');
      }
    });

    row.addEventListener('mousemove', (e) => {
      if (hoverPreview) {
        hoverPreview.style.left = `${e.clientX + 30}px`;
        hoverPreview.style.top = `${e.clientY - 60}px`;
      }
    });

    row.addEventListener('mouseleave', () => {
      if (hoverPreview) {
        hoverPreview.classList.remove('active');
      }
    });
  });

  // =========================================================================
  // 08. Case Study Deep-Dive Modal Drawer
  // =========================================================================
  const modal = document.getElementById('project-modal');
  const modalBackdrop = document.getElementById('modal-backdrop');
  const modalCloseBtn = document.getElementById('modal-close-btn');

  function openProjectModal(projectId) {
    const data = CASE_STUDIES[projectId];
    if (!data) return;

    audioFX.playOpen();

    document.getElementById('modal-num').textContent = data.num;
    document.getElementById('modal-category').textContent = data.category;
    document.getElementById('modal-year').textContent = data.year;
    document.getElementById('modal-client').textContent = data.client;
    document.getElementById('modal-title').textContent = data.title;
    document.getElementById('modal-hero-img').src = data.image;
    document.getElementById('modal-hero-img').alt = data.title;

    document.getElementById('modal-brief').textContent = data.brief;
    document.getElementById('modal-strategy').textContent = data.strategy;

    // Deliverables
    const delivList = document.getElementById('modal-deliverables');
    delivList.innerHTML = '';
    data.deliverables.forEach(item => {
      const li = document.createElement('li');
      li.textContent = item;
      delivList.appendChild(li);
    });

    // Typography
    document.getElementById('modal-type-display').textContent = data.typeDisplay;
    document.getElementById('modal-type-body').textContent = data.typeBody;
    document.getElementById('modal-type-mono').textContent = data.typeMono;

    // Color Swatches
    const paletteContainer = document.getElementById('modal-palette');
    paletteContainer.innerHTML = '';
    data.palette.forEach(swatch => {
      const item = document.createElement('div');
      item.className = 'swatch-item';
      item.title = `Click to copy ${swatch.hex}`;
      item.innerHTML = `
        <div class="swatch-color" style="background-color: ${swatch.hex};"></div>
        <span class="swatch-hex">${swatch.hex}</span>
      `;
      item.addEventListener('click', () => {
        navigator.clipboard.writeText(swatch.hex);
        audioFX.playClick(1000, 0.03);
        showToast(`Copied color ${swatch.name} (${swatch.hex})`);
      });
      paletteContainer.appendChild(item);
    });

    // Production details
    document.getElementById('modal-print-process').textContent = data.printProcess;
    document.getElementById('modal-paper-stock').textContent = data.paperStock;
    document.getElementById('modal-finish').textContent = data.finish;

    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeProjectModal() {
    if (modal) {
      modal.classList.remove('open');
      modal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      audioFX.playClick(400, 0.03);
    }
  }

  // Trigger bindings
  document.querySelectorAll('[data-project-id]').forEach(trigger => {
    trigger.addEventListener('click', (e) => {
      const pId = trigger.getAttribute('data-project-id');
      if (pId) {
        openProjectModal(pId);
      }
    });
  });

  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeProjectModal);
  if (modalBackdrop) modalBackdrop.addEventListener('click', closeProjectModal);

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('open')) {
      closeProjectModal();
    }
  });

  const modalCtaInquire = document.getElementById('modal-cta-inquire');
  if (modalCtaInquire) {
    modalCtaInquire.addEventListener('click', () => {
      closeProjectModal();
      const contactSection = document.getElementById('contact');
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: 'smooth' });
      }
    });
  }

  // =========================================================================
  // 09. 3D Spatial Monolith Three.js Engine
  // =========================================================================
  function init3DMonolith() {
    const canvas = document.getElementById('sculpture-3d-canvas');
    const container = document.getElementById('webgl-wrapper');
    if (!canvas || !container || typeof THREE === 'undefined') return;

    // 1. Scene, Camera & Renderer
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, container.clientWidth / container.clientHeight, 0.1, 100);
    camera.position.set(0, 0, 7.5);

    const renderer = new THREE.WebGLRenderer({
      canvas: canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance'
    });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;

    // 2. Procedural Studio Reflection Gradient Environment Map
    function createStudioEnvMap() {
      const size = 512;
      const envCanvas = document.createElement('canvas');
      envCanvas.width = size;
      envCanvas.height = size;
      const envCtx = envCanvas.getContext('2d');

      // Studio softbox overhead gradient
      const grad = envCtx.createRadialGradient(size * 0.5, size * 0.3, 20, size * 0.5, size * 0.5, size * 0.6);
      grad.addColorStop(0, '#ffffff');
      grad.addColorStop(0.3, '#d8d8d8');
      grad.addColorStop(0.6, '#404040');
      grad.addColorStop(1, '#0a0a0a');

      envCtx.fillStyle = grad;
      envCtx.fillRect(0, 0, size, size);

      // Contrast reflection lines
      envCtx.fillStyle = '#ffffff';
      envCtx.fillRect(size * 0.1, size * 0.1, size * 0.8, 40);
      envCtx.fillStyle = '#ff3300';
      envCtx.fillRect(size * 0.2, size * 0.8, size * 0.6, 20);

      const texture = new THREE.CanvasTexture(envCanvas);
      texture.mapping = THREE.EquirectangularReflectionMapping;
      return texture;
    }

    const studioEnvMap = createStudioEnvMap();
    scene.environment = studioEnvMap;

    // 3. Studio Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.0);
    keyLight.position.set(5, 8, 6);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xff3300, 1.5);
    rimLight.position.set(-6, -4, -5);
    scene.add(rimLight);

    const fillLight = new THREE.PointLight(0x6df0ee, 1.2, 20);
    fillLight.position.set(0, -5, 4);
    scene.add(fillLight);

    // 4. Materials Repository
    const materials = {
      obsidian: new THREE.MeshPhysicalMaterial({
        color: 0x111114,
        metalness: 0.96,
        roughness: 0.08,
        clearcoat: 1.0,
        clearcoatRoughness: 0.05,
        reflectivity: 1.0,
        envMap: studioEnvMap,
        envMapIntensity: 2.2
      }),
      ceramic: new THREE.MeshStandardMaterial({
        color: 0xf5f5f2,
        metalness: 0.1,
        roughness: 0.25,
        envMap: studioEnvMap,
        envMapIntensity: 0.9
      }),
      mercury: new THREE.MeshPhysicalMaterial({
        color: 0xffffff,
        metalness: 1.0,
        roughness: 0.02,
        transmission: 0.15,
        ior: 2.4,
        envMap: studioEnvMap,
        envMapIntensity: 3.2
      }),
      wireframe: new THREE.MeshBasicMaterial({
        color: 0xff3300,
        wireframe: true
      })
    };

    let currentMaterialKey = 'obsidian';

    // 5. Build Procedural Monolith Model
    const monolithGroup = new THREE.Group();
    scene.add(monolithGroup);

    // Core Icosahedron Monolith
    const coreGeo = new THREE.IcosahedronGeometry(1.6, 2);
    const posAttr = coreGeo.attributes.position;
    const origPositions = new Float32Array(posAttr.array);
    const normals = coreGeo.attributes.normal.array;
    coreGeo.userData.origPositions = origPositions;

    const coreMesh = new THREE.Mesh(coreGeo, materials[currentMaterialKey]);
    monolithGroup.add(coreMesh);

    // Wireframe Cage Overlay
    const wireGeo = new THREE.IcosahedronGeometry(1.605, 2);
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      wireframe: true,
      transparent: true,
      opacity: 0.12
    });
    const wireMesh = new THREE.Mesh(wireGeo, wireMat);
    monolithGroup.add(wireMesh);

    // Outer Deconstructible Crystal Facets (Explodable Shards)
    const facetGroup = new THREE.Group();
    monolithGroup.add(facetGroup);
    const facetMeshes = [];
    const facetCount = 20;

    for (let i = 0; i < facetCount; i++) {
      const fGeo = new THREE.TetrahedronGeometry(0.35 + Math.random() * 0.2);
      const fMesh = new THREE.Mesh(fGeo, materials[currentMaterialKey]);

      const phi = Math.acos(-1 + (2 * i) / facetCount);
      const theta = Math.sqrt(facetCount * Math.PI) * phi;
      const radius = 2.2;

      const originX = radius * Math.cos(theta) * Math.sin(phi);
      const originY = radius * Math.sin(theta) * Math.sin(phi);
      const originZ = radius * Math.cos(phi);

      fMesh.position.set(originX, originY, originZ);
      fMesh.userData = {
        origX: originX,
        origY: originY,
        origZ: originZ,
        dirX: originX / radius,
        dirY: originY / radius,
        dirZ: originZ / radius,
        rotSpeedX: (Math.random() - 0.5) * 0.04,
        rotSpeedY: (Math.random() - 0.5) * 0.04
      };
      fMesh.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, 0);
      facetGroup.add(fMesh);
      facetMeshes.push(fMesh);
    }

    // Floating Swiss Orbital Torus Rings
    const ringsGroup = new THREE.Group();
    monolithGroup.add(ringsGroup);

    const ringMat1 = new THREE.MeshStandardMaterial({
      color: 0xff3300,
      metalness: 0.8,
      roughness: 0.2,
      envMap: studioEnvMap
    });
    const ring1 = new THREE.Mesh(new THREE.TorusGeometry(2.7, 0.025, 16, 120), ringMat1);
    ringsGroup.add(ring1);

    const ringMat2 = new THREE.MeshStandardMaterial({
      color: 0x888888,
      metalness: 0.9,
      roughness: 0.1,
      envMap: studioEnvMap
    });
    const ring2 = new THREE.Mesh(new THREE.TorusGeometry(3.3, 0.018, 16, 120), ringMat2);
    ring2.rotation.x = Math.PI / 3;
    ringsGroup.add(ring2);

    // Indicator Metric Ticks on Ring 2
    for (let t = 0; t < 12; t++) {
      const tickGeo = new THREE.BoxGeometry(0.04, 0.08, 0.04);
      const tickMesh = new THREE.Mesh(tickGeo, ringMat1);
      const angle = (t / 12) * Math.PI * 2;
      tickMesh.position.set(Math.cos(angle) * 3.3, Math.sin(angle) * 3.3, 0);
      ring2.add(tickMesh);
    }

    // 6. Interaction & Dynamics State
    let isDragging = false;
    let prevMouseX = 0;
    let prevMouseY = 0;
    let rotX = 0.2;
    let rotY = 0.4;
    let targetRotX = 0.2;
    let targetRotY = 0.4;

    let explodeFactor = 0;
    let targetExplodeFactor = 0;
    let orbitSpeed = 1.0;
    let morphPulseIntensity = 0.3;
    let clickPulse = 0;
    let time3D = 0;

    // HUD Elements
    const hudRotReadout = document.getElementById('hud-rot-readout');
    const hudFpsCounter = document.getElementById('hud-fps-counter');

    // Pointer Events on 3D Container
    container.addEventListener('pointerdown', (e) => {
      isDragging = true;
      prevMouseX = e.clientX;
      prevMouseY = e.clientY;
      container.style.cursor = 'grabbing';
    });

    window.addEventListener('pointermove', (e) => {
      if (!isDragging) return;
      const deltaX = e.clientX - prevMouseX;
      const deltaY = e.clientY - prevMouseY;

      targetRotY += deltaX * 0.006;
      targetRotX += deltaY * 0.006;

      prevMouseX = e.clientX;
      prevMouseY = e.clientY;
    });

    window.addEventListener('pointerup', () => {
      if (isDragging) {
        isDragging = false;
        container.style.cursor = 'grab';
      }
    });

    // Zoom on Wheel
    container.addEventListener('wheel', (e) => {
      e.preventDefault();
      camera.position.z = THREE.MathUtils.clamp(camera.position.z + e.deltaY * 0.005, 4.5, 12.0);
    }, { passive: false });

    // Click on canvas triggers pulse deformation
    canvas.addEventListener('click', () => {
      clickPulse = 1.0;
      audioFX.playClick(900, 0.06, 'triangle');
      showToast('Kinetic vertex deformation triggered');
    });

    // Material Preset Selector Buttons
    const matButtons = document.querySelectorAll('.mat-btn');
    matButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        matButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentMaterialKey = btn.getAttribute('data-mat');

        const activeMat = materials[currentMaterialKey];
        coreMesh.material = activeMat;
        facetMeshes.forEach(f => f.material = activeMat);

        audioFX.playClick(1000, 0.04);
        showToast(`3D Shader set to ${btn.querySelector('.mat-name').textContent.trim()}`);
      });
    });

    // Slider Controls
    const sliderExplode = document.getElementById('slider-3d-explode');
    const valExplode = document.getElementById('val-3d-explode');
    if (sliderExplode) {
      sliderExplode.addEventListener('input', (e) => {
        targetExplodeFactor = parseInt(e.target.value) / 100;
        if (valExplode) valExplode.textContent = `${e.target.value}%`;
      });
    }

    const sliderSpeed = document.getElementById('slider-3d-speed');
    const valSpeed = document.getElementById('val-3d-speed');
    if (sliderSpeed) {
      sliderSpeed.addEventListener('input', (e) => {
        orbitSpeed = parseInt(e.target.value) / 10;
        if (valSpeed) valSpeed.textContent = `${orbitSpeed.toFixed(1)}x`;
      });
    }

    const sliderMorph = document.getElementById('slider-3d-morph');
    const valMorph = document.getElementById('val-3d-morph');
    if (sliderMorph) {
      sliderMorph.addEventListener('input', (e) => {
        morphPulseIntensity = parseInt(e.target.value) / 100;
        if (valMorph) valMorph.textContent = `${e.target.value}%`;
      });
    }

    // Toggles
    const toggleRings = document.getElementById('toggle-3d-rings');
    if (toggleRings) {
      toggleRings.addEventListener('click', () => {
        ringsGroup.visible = !ringsGroup.visible;
        toggleRings.classList.toggle('active', ringsGroup.visible);
        toggleRings.textContent = `ORBITAL RINGS: ${ringsGroup.visible ? 'ON' : 'OFF'}`;
        audioFX.playToggle();
      });
    }

    const toggleShards = document.getElementById('toggle-3d-shards');
    if (toggleShards) {
      toggleShards.addEventListener('click', () => {
        facetGroup.visible = !facetGroup.visible;
        toggleShards.classList.toggle('active', facetGroup.visible);
        toggleShards.textContent = `SHARD NODES: ${facetGroup.visible ? 'ON' : 'OFF'}`;
        audioFX.playToggle();
      });
    }

    const btnTriggerPulse = document.getElementById('btn-trigger-pulse');
    if (btnTriggerPulse) {
      btnTriggerPulse.addEventListener('click', () => {
        clickPulse = 1.2;
        audioFX.playClick(1100, 0.08, 'sawtooth');
        showToast('Kinetic pulse wave propagated through 3D sculpture');
      });
    }

    const btnReset3D = document.getElementById('btn-reset-3d');
    if (btnReset3D) {
      btnReset3D.addEventListener('click', () => {
        targetRotX = 0.2;
        targetRotY = 0.4;
        targetExplodeFactor = 0;
        orbitSpeed = 1.0;
        camera.position.set(0, 0, 7.5);
        if (sliderExplode) { sliderExplode.value = 0; if (valExplode) valExplode.textContent = '0%'; }
        if (sliderSpeed) { sliderSpeed.value = 10; if (valSpeed) valSpeed.textContent = '1.0x'; }
        audioFX.playClick(600, 0.04);
        showToast('3D Monolith orientation & parameters reset');
      });
    }

    // Resize Handler
    function handleResize() {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    }
    window.addEventListener('resize', handleResize);

    // 7. Render Loop
    let frameCount = 0;
    let lastFpsUpdate = performance.now();

    function animate3D(now) {
      requestAnimationFrame(animate3D);

      time3D += 0.01 * orbitSpeed;

      // Smooth inertia rotation
      if (!isDragging) {
        targetRotY += 0.003 * orbitSpeed;
      }
      rotX += (targetRotX - rotX) * 0.08;
      rotY += (targetRotY - rotY) * 0.08;

      monolithGroup.rotation.x = rotX;
      monolithGroup.rotation.y = rotY;

      // Update HUD coordinates
      if (hudRotReadout) {
        const degX = ((rotX * 180) / Math.PI) % 360;
        const degY = ((rotY * 180) / Math.PI) % 360;
        hudRotReadout.textContent = `ROTATION: X: ${degX.toFixed(1)}° | Y: ${degY.toFixed(1)}° | SCALE: ${(1 + explodeFactor * 0.5).toFixed(2)}`;
      }

      // Smooth Explode Shards
      explodeFactor += (targetExplodeFactor - explodeFactor) * 0.08;
      facetMeshes.forEach(f => {
        const d = f.userData;
        const dist = 1.0 + (explodeFactor * 2.8);
        f.position.set(d.origX * dist, d.origY * dist, d.origZ * dist);
        f.rotation.x += d.rotSpeedX;
        f.rotation.y += d.rotSpeedY;
      });

      // Rotating Rings
      ring1.rotation.z += 0.008 * orbitSpeed;
      ring2.rotation.z -= 0.005 * orbitSpeed;

      // Vertex Wave & Pulse Deformation on Core Monolith
      clickPulse *= 0.94; // Decay pulse
      const posArray = coreMesh.geometry.attributes.position.array;
      const count = posArray.length / 3;

      for (let i = 0; i < count; i++) {
        const idx = i * 3;
        const ox = origPositions[idx];
        const oy = origPositions[idx + 1];
        const oz = origPositions[idx + 2];

        const nx = normals[idx];
        const ny = normals[idx + 1];
        const nz = normals[idx + 2];

        const wave = Math.sin(time3D * 3 + ox * 2 + oy * 2) * (0.05 * morphPulseIntensity);
        const pulse = Math.sin(time3D * 8 + i) * (clickPulse * 0.25);

        posArray[idx] = ox + nx * (wave + pulse);
        posArray[idx + 1] = oy + ny * (wave + pulse);
        posArray[idx + 2] = oz + nz * (wave + pulse);
      }
      coreMesh.geometry.attributes.position.needsUpdate = true;
      coreMesh.geometry.computeVertexNormals();

      // FPS Calculation
      frameCount++;
      if (now - lastFpsUpdate >= 1000) {
        const fps = Math.round((frameCount * 1000) / (now - lastFpsUpdate));
        if (hudFpsCounter) hudFpsCounter.textContent = `${fps} FPS`;
        frameCount = 0;
        lastFpsUpdate = now;
      }

      renderer.render(scene, camera);
    }

    requestAnimationFrame(animate3D);
  }

  // Initialize 3D Monolith
  init3DMonolith();

  // =========================================================================
  // 10. Kinetic Typography & Poster Playground
  // =========================================================================
  const posterCanvas = document.getElementById('poster-canvas');
  if (posterCanvas) {
    const pCtx = posterCanvas.getContext('2d');

    // Controls
    const textInput = document.getElementById('poster-text-input');
    const subtextInput = document.getElementById('poster-subtext-input');
    const sliderDistortion = document.getElementById('slider-distortion');
    const sliderFrequency = document.getElementById('slider-frequency');
    const sliderTracking = document.getElementById('slider-tracking');
    const sliderWeight = document.getElementById('slider-weight');

    const valDistortion = document.getElementById('val-distortion');
    const valFrequency = document.getElementById('val-frequency');
    const valTracking = document.getElementById('val-tracking');
    const valWeight = document.getElementById('val-weight');

    const toggleGrid = document.getElementById('toggle-grid');
    const toggleBarcode = document.getElementById('toggle-barcode');
    const toggleInvert = document.getElementById('toggle-invert');
    const btnResetPoster = document.getElementById('btn-reset-poster');
    const btnExportPoster = document.getElementById('btn-export-poster');

    let state = {
      text: "SYSTEMIC / DISORDER",
      subtext: "SWISS CONTEMPORARY // 2026",
      distortion: 35,
      frequency: 18,
      tracking: 8,
      weight: 800,
      showGrid: true,
      showBarcode: true,
      inverted: false,
      time: 0
    };

    function updateLabels() {
      if (valDistortion) valDistortion.textContent = `${state.distortion}px`;
      if (valFrequency) valFrequency.textContent = `${(state.frequency / 10).toFixed(1)} Hz`;
      if (valTracking) valTracking.textContent = `${state.tracking}px`;
      if (valWeight) valWeight.textContent = state.weight;
    }

    if (textInput) textInput.addEventListener('input', (e) => state.text = e.target.value.toUpperCase());
    if (subtextInput) subtextInput.addEventListener('input', (e) => state.subtext = e.target.value.toUpperCase());

    if (sliderDistortion) sliderDistortion.addEventListener('input', (e) => {
      state.distortion = parseInt(e.target.value);
      updateLabels();
    });

    if (sliderFrequency) sliderFrequency.addEventListener('input', (e) => {
      state.frequency = parseInt(e.target.value);
      updateLabels();
    });

    if (sliderTracking) sliderTracking.addEventListener('input', (e) => {
      state.tracking = parseInt(e.target.value);
      updateLabels();
    });

    if (sliderWeight) sliderWeight.addEventListener('input', (e) => {
      state.weight = parseInt(e.target.value);
      updateLabels();
    });

    if (toggleGrid) toggleGrid.addEventListener('click', () => {
      state.showGrid = !state.showGrid;
      toggleGrid.classList.toggle('active', state.showGrid);
      toggleGrid.textContent = `GRID OVERLAY: ${state.showGrid ? 'ON' : 'OFF'}`;
      audioFX.playToggle();
    });

    if (toggleBarcode) toggleBarcode.addEventListener('click', () => {
      state.showBarcode = !state.showBarcode;
      toggleBarcode.classList.toggle('active', state.showBarcode);
      toggleBarcode.textContent = `BARCODE: ${state.showBarcode ? 'ON' : 'OFF'}`;
      audioFX.playToggle();
    });

    if (toggleInvert) toggleInvert.addEventListener('click', () => {
      state.inverted = !state.inverted;
      toggleInvert.classList.toggle('active', state.inverted);
      audioFX.playToggle();
    });

    if (btnResetPoster) btnResetPoster.addEventListener('click', () => {
      state = {
        text: "SYSTEMIC / DISORDER",
        subtext: "SWISS CONTEMPORARY // 2026",
        distortion: 35,
        frequency: 18,
        tracking: 8,
        weight: 800,
        showGrid: true,
        showBarcode: true,
        inverted: false,
        time: 0
      };
      if (textInput) textInput.value = state.text;
      if (subtextInput) subtextInput.value = state.subtext;
      if (sliderDistortion) sliderDistortion.value = state.distortion;
      if (sliderFrequency) sliderFrequency.value = state.frequency;
      if (sliderTracking) sliderTracking.value = state.tracking;
      if (sliderWeight) sliderWeight.value = state.weight;
      if (toggleGrid) {
        toggleGrid.classList.add('active');
        toggleGrid.textContent = 'GRID OVERLAY: ON';
      }
      if (toggleBarcode) {
        toggleBarcode.classList.add('active');
        toggleBarcode.textContent = 'BARCODE: ON';
      }
      if (toggleInvert) toggleInvert.classList.remove('active');
      updateLabels();
      audioFX.playClick(600, 0.04);
      showToast('Poster settings reset to Swiss defaults');
    });

    // Poster Export Action
    if (btnExportPoster) {
      btnExportPoster.addEventListener('click', () => {
        audioFX.playClick(1100, 0.06);
        const link = document.createElement('a');
        link.download = `MAKSYM-BLEIBTGLEICH-POSTER-${Date.now()}.png`;
        link.href = posterCanvas.toDataURL('image/png');
        link.click();
        showToast('Generative poster exported to PNG successfully');
      });
    }

    function renderPoster() {
      state.time += (state.frequency * 0.002);

      const width = posterCanvas.width;
      const height = posterCanvas.height;

      const bgColor = state.inverted ? '#0d0d0d' : '#f8f8f6';
      const textColor = state.inverted ? '#f4f4f2' : '#0a0a0a';
      const accentColor = '#ff3300';
      const mutedColor = state.inverted ? '#444444' : '#c8c8c4';

      pCtx.fillStyle = bgColor;
      pCtx.fillRect(0, 0, width, height);

      // Grid Lines
      if (state.showGrid) {
        pCtx.strokeStyle = mutedColor;
        pCtx.lineWidth = 1;

        // Vertical lines
        for (let x = 40; x < width; x += 80) {
          pCtx.beginPath();
          pCtx.moveTo(x, 0);
          pCtx.lineTo(x, height);
          pCtx.stroke();
        }

        // Horizontal lines
        for (let y = 40; y < height; y += 80) {
          pCtx.beginPath();
          pCtx.moveTo(0, y);
          pCtx.lineTo(width, y);
          pCtx.stroke();
        }

        // Crosshairs
        pCtx.fillStyle = textColor;
        pCtx.font = '10px "JetBrains Mono"';
        pCtx.fillText('+ 52.5200° N, 13.4050° E', 45, 30);
        pCtx.fillText('ISSUE // VOL. 26', width - 150, 30);
      }

      // Poster Header Meta
      pCtx.fillStyle = textColor;
      pCtx.font = '700 12px "Space Grotesk"';
      pCtx.fillText("MAKSYM BLEIBTGLEICH — GRAPHIC ARCHITECTURE", 40, 70);
      
      pCtx.fillStyle = accentColor;
      pCtx.fillText("● BASEL EXHIBITION 2026", width - 190, 70);

      // Kinetic Wavy Headline Rendering
      const lines = state.text.split('/');
      let startY = height * 0.28;

      lines.forEach((lineText, lIdx) => {
        const cleanText = lineText.trim();
        pCtx.font = `${state.weight} 46px "Syne", sans-serif`;
        pCtx.fillStyle = textColor;

        // Wave Slicing
        const sliceCount = 20;
        const textWidth = pCtx.measureText(cleanText).width;
        const posX = 40;

        for (let i = 0; i < sliceCount; i++) {
          const wave = Math.sin(state.time + (i * 0.3) + lIdx) * state.distortion;
          const letterTrack = state.tracking;

          // Draw slice
          pCtx.save();
          pCtx.translate(wave, 0);
          pCtx.letterSpacing = `${letterTrack}px`;
          pCtx.fillText(cleanText, posX, startY + (lIdx * 64));
          pCtx.restore();
        }
      });

      // Subtitle
      pCtx.font = '600 14px "Space Grotesk"';
      pCtx.fillStyle = state.inverted ? '#999' : '#555';
      pCtx.fillText(state.subtext, 40, startY + (lines.length * 64) + 30);

      // Mid-section Graphic Halftone Block
      const blockY = height * 0.58;
      const blockH = 140;
      pCtx.strokeStyle = textColor;
      pCtx.lineWidth = 2;
      pCtx.strokeRect(40, blockY, width - 80, blockH);

      pCtx.fillStyle = textColor;
      pCtx.font = '800 32px "Syne"';
      pCtx.fillText("027", 60, blockY + 55);

      pCtx.font = '500 11px "Space Grotesk"';
      pCtx.fillText("RADICAL FORM THROUGH SWISS COMPUTATION", 60, blockY + 85);
      pCtx.fillText("SYSTEMIC ORDER // MONUMENTAL TENSION", 60, blockY + 105);

      // Barcode graphic
      if (state.showBarcode) {
        const barcodeX = width - 180;
        const barcodeY = blockY + 25;
        pCtx.fillStyle = textColor;
        for (let b = 0; b < 28; b++) {
          const bWidth = (b % 3 === 0) ? 4 : (b % 2 === 0 ? 2 : 1);
          pCtx.fillRect(barcodeX + (b * 4.5), barcodeY, bWidth, 75);
        }
        pCtx.font = '10px "JetBrains Mono"';
        pCtx.fillText("03847-B / 492", barcodeX, barcodeY + 95);
      }

      // Bottom Credits
      pCtx.fillStyle = mutedColor;
      pCtx.font = '9px "JetBrains Mono"';
      pCtx.fillText("BERLIN • TOKYO • ZURICH", 40, height - 30);
      pCtx.fillText("BLEIBTGLEICH.STUDIO // 2026", width - 200, height - 30);

      requestAnimationFrame(renderPoster);
    }
    requestAnimationFrame(renderPoster);
  }

  // =========================================================================
  // 10. Scope Estimator & Brief Generator Engine
  // =========================================================================
  const serviceChips = document.querySelectorAll('.service-chip');
  const timeframeCards = document.querySelectorAll('.radio-card');
  const estTimeline = document.getElementById('est-timeline');
  const estDeliverablesCount = document.getElementById('est-deliverables-count');
  const estInclusionsList = document.getElementById('est-inclusions-list');
  const estBriefText = document.getElementById('est-brief-text');
  const btnCopyBrief = document.getElementById('btn-copy-brief');

  const INCLUSIONS_MAP = {
    brand: "Brand Architecture System, Vector Monograms & Identity Guidelines",
    editorial: "Editorial Book Layout, Grid Systems & Typography Specimen",
    packaging: "Luxury Box Structural Design, Deboss Dies & Bottle Labels",
    '3d': "3D Spatial Key Visuals, Dynamic Renders & Lighting Rig Setup",
    web: "Digital Design System, UI Components & Responsive Guidelines",
    poster: "Experimental Typographic Poster Series & Exhibition Collateral"
  };

  function updateEstimator() {
    let totalWeeks = 0;
    let selectedServices = [];

    serviceChips.forEach(chip => {
      if (chip.classList.contains('active')) {
        const weeks = parseInt(chip.getAttribute('data-weeks') || '2');
        const sName = chip.getAttribute('data-name');
        const sKey = chip.getAttribute('data-service');
        totalWeeks += weeks;
        selectedServices.push({ key: sKey, name: sName });
      }
    });

    let multiplier = 1.0;
    let paceLabel = "Standard Pace";
    timeframeCards.forEach(card => {
      const input = card.querySelector('input');
      if (input && input.checked) {
        card.classList.add('active');
        if (input.value === 'accelerated') {
          multiplier = 0.75;
          paceLabel = "Accelerated Sprint";
        } else if (input.value === 'enterprise') {
          multiplier = 1.4;
          paceLabel = "Comprehensive Multi-Channel Rollout";
        }
      } else {
        card.classList.remove('active');
      }
    });

    const calculatedWeeksMin = Math.max(2, Math.round(totalWeeks * multiplier * 0.8));
    const calculatedWeeksMax = Math.max(3, Math.round(totalWeeks * multiplier * 1.2));
    const deliverablesCount = selectedServices.length * 4;

    if (estTimeline) estTimeline.textContent = `${calculatedWeeksMin} — ${calculatedWeeksMax} WEEKS`;
    if (estDeliverablesCount) estDeliverablesCount.textContent = `${deliverablesCount} CORE ASSETS`;

    if (estInclusionsList) {
      estInclusionsList.innerHTML = '';
      if (selectedServices.length === 0) {
        estInclusionsList.innerHTML = '<li>Please select at least one discipline above</li>';
      } else {
        selectedServices.forEach(s => {
          const li = document.createElement('li');
          li.textContent = INCLUSIONS_MAP[s.key] || s.name;
          estInclusionsList.appendChild(li);
        });
      }
    }

    if (estBriefText) {
      const names = selectedServices.map(s => s.name).join(', ') || 'Custom Consultation';
      estBriefText.textContent = `Project Scope: ${names} | Pacing: ${paceLabel} | Target Delivery: ${calculatedWeeksMin}-${calculatedWeeksMax} Weeks | Status: Q3/Q4 Commission.`;
    }
  }

  serviceChips.forEach(chip => {
    chip.addEventListener('click', () => {
      chip.classList.toggle('active');
      const checkSpan = chip.querySelector('.chip-check');
      if (checkSpan) {
        checkSpan.textContent = chip.classList.contains('active') ? '✓' : '+';
      }
      audioFX.playClick(850, 0.02);
      updateEstimator();
    });
  });

  timeframeCards.forEach(card => {
    card.addEventListener('click', () => {
      audioFX.playClick(700, 0.03);
      setTimeout(updateEstimator, 50);
    });
  });

  if (btnCopyBrief && estBriefText) {
    btnCopyBrief.addEventListener('click', () => {
      navigator.clipboard.writeText(estBriefText.textContent.trim());
      audioFX.playClick(1200, 0.05);
      showToast('Project Scope Brief copied to clipboard');
    });
  }

  updateEstimator();

  // =========================================================================
  // 11. Navigation Drawer & Menu
  // =========================================================================
  const menuToggle = document.getElementById('menu-toggle');
  const navDrawer = document.getElementById('nav-drawer');
  const drawerClose = document.getElementById('drawer-close');
  const drawerLinks = document.querySelectorAll('.drawer-link');

  if (menuToggle && navDrawer) {
    menuToggle.addEventListener('click', () => {
      navDrawer.classList.add('open');
      navDrawer.setAttribute('aria-hidden', 'false');
      audioFX.playOpen();
    });
  }

  if (drawerClose && navDrawer) {
    drawerClose.addEventListener('click', () => {
      navDrawer.classList.remove('open');
      navDrawer.setAttribute('aria-hidden', 'true');
      audioFX.playClick(500, 0.03);
    });
  }

  drawerLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (navDrawer) {
        navDrawer.classList.remove('open');
        navDrawer.setAttribute('aria-hidden', 'true');
      }
    });
  });

  // =========================================================================
  // 12. Theme Inverter (Swiss Light <-> Obsidian Dark)
  // =========================================================================
  const themeToggle = document.getElementById('theme-toggle');
  const themeLabel = document.getElementById('theme-label');

  if (themeToggle && themeLabel) {
    themeToggle.addEventListener('click', () => {
      const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
      const newTheme = currentTheme === 'light' ? 'dark' : 'light';
      document.documentElement.setAttribute('data-theme', newTheme);
      document.body.className = `theme-${newTheme}`;

      themeLabel.textContent = newTheme === 'light' ? 'SWISS LIGHT' : 'OBSIDIAN DARK';
      audioFX.playToggle();
      showToast(`Switched to ${newTheme === 'light' ? 'Swiss Light' : 'Obsidian Dark'} aesthetic`);
    });
  }

  // =========================================================================
  // 13. Direct Email Copy & Contact Form Transmission
  // =========================================================================
  const btnCopyEmail = document.getElementById('btn-copy-email');
  if (btnCopyEmail) {
    btnCopyEmail.addEventListener('click', () => {
      navigator.clipboard.writeText('hello@bleibtgleich.studio');
      audioFX.playClick(1000, 0.04);
      showToast('Direct Studio email copied (hello@bleibtgleich.studio)');
    });
  }

  const contactForm = document.getElementById('studio-contact-form');
  const formStatusMsg = document.getElementById('form-status-msg');
  if (contactForm) {
    contactForm.addEventListener('submit', () => {
      audioFX.playClick(1200, 0.08);
      if (formStatusMsg) {
        formStatusMsg.textContent = 'TRANSMITTING INQUIRY TO STUDIO...';
        setTimeout(() => {
          formStatusMsg.textContent = '✓ TRANSMISSION RECEIVED. WE WILL RESPOND WITHIN 24H.';
          showToast('Inquiry transmitted to Maksym Bleibtgleich Studio');
          contactForm.reset();
        }, 800);
      }
    });
  }

  // Back to Top Button
  const btnBackToTop = document.getElementById('btn-back-to-top');
  if (btnBackToTop) {
    btnBackToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      audioFX.playClick(800, 0.04);
    });
  }

  // =========================================================================
  // 14. Real-time Studio World Clocks
  // =========================================================================
  const clockBerlin = document.getElementById('clock-berlin');
  const clockNyc = document.getElementById('clock-nyc');
  const clockTokyo = document.getElementById('clock-tokyo');

  function updateClocks() {
    const now = new Date();

    if (clockBerlin) {
      clockBerlin.textContent = now.toLocaleTimeString('en-GB', { timeZone: 'Europe/Berlin', hour12: false }) + ' CET';
    }
    if (clockNyc) {
      clockNyc.textContent = now.toLocaleTimeString('en-US', { timeZone: 'America/New_York', hour12: false }) + ' EDT';
    }
    if (clockTokyo) {
      clockTokyo.textContent = now.toLocaleTimeString('ja-JP', { timeZone: 'Asia/Tokyo', hour12: false }) + ' JST';
    }
  }
  updateClocks();
  setInterval(updateClocks, 1000);

  // =========================================================================
  // 15. Toast Notification System
  // =========================================================================
  let toastTimer;
  function showToast(message) {
    const toast = document.getElementById('toast-notification');
    if (!toast) return;

    toast.textContent = message;
    toast.classList.add('active');

    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('active');
    }, 3200);
  }

});
