// Single source of truth for every portfolio draft. Plain data; pages render it with textContent/escaping.
window.PROFILE = {
  name: "Sergio Gómez Damas",
  role: "Aerospace and telecommunications engineer focused on satellites",
  tagline: "Satellite drag and space-weather data · aerospace and telecom engineer · MSc Aerospace Engineering student, UPC",
  short: "I analyse thermospheric density records and test the models used to predict the drag that lowers satellite orbits.",
  about: [
    "I hold a double bachelor's degree in Aerospace Systems Engineering and Telecommunications Systems Engineering from the Universitat Politècnica de Catalunya (UPC), and I'm now in UPC's Master's degree in Aerospace Engineering (expected 2028), heading for its space specialisation.",
    "My bachelor's thesis asked how thermospheric density, and with it satellite drag, responds to the Sun, geomagnetic storms and rising CO₂, and how well the empirical models used for drag prediction keep up.",
    "I like problems that combine physics, data and hardware: from causal-discovery pipelines and surveillance-data decoders to a low-cost solar radio sensor network I'm sketching as a possible master's thesis.",
  ],
  avail: "Open to internships, mobility stays and master's thesis placements in satellite systems, the space environment, and orbit and drag modelling.",
  seeking: "I'm looking for an internship, a mobility stay or a master's thesis placement in satellite systems, the space environment, or orbit and drag modelling.",
  location: "Barcelona, Spain",
  // Date of the content snapshot, used by timeline graphics (decimal year and label).
  snapshot: { t: 2026.92, label: "Dec 2026" },
  links: {
    email: "sergio.gomezdamas@gmail.com",
    linkedin: "https://www.linkedin.com/in/sergio-gomez-damas-0645ab17a/",
    github: "https://github.com/Sergiogd112",
    cv: "cv/Sergio_Gomez_Damas_Europass_CV.pdf",
  },
  portrait: { src: "img/portrait.jpg", alt: "Sergio Gómez Damas smiling from the cockpit of an airliner", faceAlt: "Portrait of Sergio Gómez Damas, smiling" },

  thesis: {
    title: "Analysis of long-term coupling of the thermospheric density and the tropospheric CO₂",
    heading: "Thermospheric density trends and the models used for satellite drag",
    kind: "Bachelor's thesis · UPC, 2026 · grade 9.9/10",
    advisors: "Supervised by Pilar Gil Pons and Jordi Gutiérrez Cabello (UPC Department of Physics)",
    headline: "After adjusting for solar activity, thermospheric density near 400 km fell by 4.9% per decade in a 1967–2019 orbit-derived global-mean record and by 5.8% per decade in a 2000–2019 subset of the assimilative HASDM density model near Mauna Loa.",
    teaser: "near 400 km, solar-adjusted thermospheric density fell by 4.9% per decade in a 1967–2019 orbit-derived global-mean record and by 5.8% per decade in a 2000–2019 grid subset of the assimilative HASDM density model near Mauna Loa.",
    hero: "after adjusting for solar activity, density near 400 km fell by 5.8% per decade over 2000–2019 in a subset of the assimilative HASDM model near Mauna Loa, while NRLMSIS models sampled at the same points and times gave about −1% per decade, with intervals that include zero.",
    lead: "My thesis found that, after adjusting for solar activity, density near 400 km fell by 5.8% per decade over 2000–2019 in a HASDM subset near Mauna Loa, while NRLMSIS models sampled at the same points and times gave about −1% per decade, with intervals that include zero.",
    // The matched model comparison as one sentence, for designs whose research headline gives only the two records.
    modelGap: "NRLMSIS models sampled at the same HASDM points and times gave about −1% per decade, with intervals that include zero.",
    // Two short sentences for narrow screens and short hero leads.
    leadShort: "My thesis: after accounting for solar activity, upper-atmosphere density near 400 km fell 5.8% per decade in a 2000–2019 subset of the HASDM reference model near Mauna Loa. The NRLMSIS density models gave only about −1% per decade at the same points and times, not significantly different from zero.",
    // Trend estimates from the thesis (section 5 synthesis), % per decade with 95% Newey–West (HAC) intervals.
    trends: [
      { label: "Global-mean record", span: "1967–2019", est: -4.9, lo: -6.0, hi: -3.9 },
      { label: "HASDM subset", span: "near Mauna Loa, 2000–2019", est: -5.8, lo: -8.3, hi: -3.1 },
      // The thesis text gives only the range of the three MSIS point estimates; their intervals include zero.
      { label: "NRLMSIS baselines", span: "near Mauna Loa, 2000–2019", range: true, lo: -1.2, hi: -1.1, note: ["point estimates −1.2 to −1.1% per decade", "intervals include zero"] },
    ],
    question: "Density in the thermosphere is driven mostly by solar EUV and geomagnetic activity, but rising CO₂ cools the upper atmosphere and makes it contract over decades. Can that long-term signal be separated from the solar cycle, and do the empirical models used for orbit prediction capture it?",
    method: [
      "Three density sources: an orbit-derived global-mean density record, the TU Delft satellite density dataset (accelerometer and GNSS/POD derived), and a nearest-grid-point subset of HASDM, an assimilative density model, near Mauna Loa.",
      "Drivers: F10.7, Ap and Kp space-weather indices and Mauna Loa CO₂; retrieved SABER CO₂ cooling diagnostics as context for the HASDM analyses.",
      "Methods: time-series and spectral analysis (FFT, Lomb–Scargle for irregular sampling), correlation, solar-adjusted calendar-time regression for the long-term trends, activity-binned regression, and PCMCI+ causal discovery in Tigramite (partial-correlation tests, with CMIknn as a non-linear robustness check).",
      "Model validation: log density-ratio error of NRLMSISE-00, NRLMSIS 2.0 and NRLMSIS 2.1 (via PyMSIS) against TU Delft and HASDM densities.",
    ],
    caveat: "The global-mean and HASDM trends are consistent with thermospheric cooling as CO₂ rises, but each trend is specific to its dataset and is not a CO₂-only causal estimate.",
    result: "The global-mean and HASDM trends are consistent with thermospheric cooling as CO₂ rises, but each trend is specific to its dataset and is not a CO₂-only causal estimate.",
    findings: [
      "Solar forcing dominates the resolved density variability; geomagnetic activity adds a secondary contribution, strongest in disturbed periods.",
      "In detrended anomalies at lags from days to about seven months, the causal-discovery tests found no direct link from surface CO₂ to density. That speaks to short- and medium-term variability, not to the decades-long trends above. Tests: PCMCI+ with partial-correlation tests after false-discovery-rate correction, and pre-specified non-linear CMIknn checks with unadjusted permutation p-values.",
      "Against TU Delft mission densities, NRLMSIS 2.0 and 2.1 generally gave smaller residuals than NRLMSISE-00; against HASDM they reduce the structure in the residuals but do not remove it. The improvement is not uniform across altitude, activity level or metric.",
    ],
    why: "Why it matters: lower density means less drag, so satellites and debris decay more slowly. Orbit-lifetime and re-entry forecasts rely on empirical models such as NRLMSIS, so a model that misses a slow decline can bias them.",
    next: "With my supervisors I'm developing these results into a journal article, and I'm migrating the analysis into an open-source toolkit, thermodense.",
    links: [
      { label: "Read the thesis (UPCommons)", href: "https://upcommons.upc.edu/entities/publication/5ee798e5-9568-49cc-9591-709bfb29c74e" },
      { label: "thermodense on GitHub", href: "https://github.com/Sergiogd112/thermodense" },
    ],
    trendNote: "Solar-adjusted trends from my thesis (Figure 5.70), fitted to daily mean log density while controlling for the 81-day mean F10.7 and its square, with the slopes converted to % per decade: dots are point estimates and lines their 95% Newey–West intervals; the NRLMSIS bracket spans the point estimates of NRLMSISE-00, NRLMSIS 2.0 and NRLMSIS 2.1. TU Delft's 450–500 km bins, fitted after accounting for offsets between satellite missions, gave −3.2% to +0.2% per decade, all with intervals that include zero (not plotted).",
    credits: "Thesis data credits: global-mean density (Emmert, NRL), TU Delft thermosphere density products, HASDM (Space Environment Technologies), NRLMSIS (NRL), NOAA GML Mauna Loa CO₂, F10.7 (NRC and NRCan, at Ottawa and Algonquin, then DRAO Penticton from 1991) and Ap/Kp (GFZ Potsdam) via CelesTrak, SABER/TIMED (NASA). None of the thesis density data are republished here.",
  },

  chart: {
    title: "Two forcings, two time scales",
    caption: "Monthly F10.7, a ground-measured radio proxy for the Sun's extreme-ultraviolet output, swings with the 11-year cycle; seasonally adjusted CO₂ at Mauna Loa shows a steady long-term rise. They are context for the density analysis: two of the drivers my thesis studied, alongside geomagnetic activity.",
    credit: "Data: Mauna Loa monthly CO₂ from NOAA GML (Scripps Institution of Oceanography before May 1974), seasonally adjusted, with NOAA's interpolated values for missing months; NOAA substituted Maunakea Observatory measurements from December 2022 to 4 July 2023, and its latest months are preliminary. F10.7 from CelesTrak SW-All, adjusted to 1 AU: measured by the National Research Council Canada, with Natural Resources Canada, at Ottawa and Algonquin until 1991 and at DRAO Penticton since; monthly means of the observed and CelesTrak-interpolated daily values, for months with at least 20 such days (snapshot of December 2026). Plotted by me.",
  },

  projects: [
    {
      id: "thermodense",
      title: "thermodense",
      tag: "Open-source research code",
      year: "since 2026",
      text: "An early-stage Python toolkit for thermospheric density work. Its prototype orbit-decay module estimates the drag-weighted effective density a satellite flew through between two-line element sets (TLEs) at least three days apart: it samples the orbit with SGP4 and, assuming drag caused the change in mean motion, converts that change into density with a supplied ballistic coefficient. I adapted it to Python from existing MATLAB scripts. I'm migrating the thesis's model-benchmarking workflow into it step by step, checking each step against the thesis outputs, so that workflow is not yet available in the package.",
      stack: ["Python", "uv", "PyMSIS", "SGP4", "Tigramite", "pytest"],
      href: "https://github.com/Sergiogd112/thermodense",
      href2: { label: "Orbit-decay density module", href: "https://github.com/Sergiogd112/thermodense/blob/master/src/thermodense/tle_density.py" },
    },
    {
      id: "asterix",
      title: "ASTERIX decoder and dashboard",
      tag: "Air-traffic surveillance data · team of two",
      year: "2025",
      text: "A decoder for two categories of EUROCONTROL ASTERIX surveillance data (ADS-B target reports in CAT021 and monoradar target reports in CAT048), with an interactive map that filters traffic by position, altitude, ground status and category. I implemented the Rust decoders and the Python (DearPyGui) dashboard. Standalone dashboard builds cover Linux, Windows and Apple Silicon macOS.",
      stack: ["Rust", "Python", "DearPyGui"],
      href: "https://github.com/Sergiogd112/asterix_decoder",
      href2: { label: "Release v0.2.3", href: "https://github.com/Sergiogd112/asterix_decoder/releases/tag/v0.2.3" },
    },
    {
      id: "anonymiser",
      title: "Selective face redaction for video",
      tag: "UGIAT Technologies · internship",
      year: "2025",
      text: "I built the pipeline that pixelates only selected people in a video: face detection (YuNet) and identification (SFace) with a ChromaDB vector database, behind a Flask and OpenCV API, plus a Next.js interface for configuration and review.",
      stack: ["Python", "OpenCV", "Flask", "Next.js"],
      href: null,
    },
    {
      id: "simulator",
      title: "Network simulator modernisation",
      tag: "UPC Department of Network Engineering · scholarship",
      year: "2024",
      text: "I migrated the Internet Architecture and Protocols teaching simulator from Ubuntu 16.04 and LXC to Ubuntu 24.04 and Docker, wrote a Go CLI that builds and deploys simulation scenarios, and ported the services students use: routing (FRRouting), DNS (BIND), web (Apache2), mail (Postfix, Dovecot) and VoIP (Kamailio).",
      stack: ["Go", "Docker", "Linux networking", "FRRouting"],
      href: null,
    },
    {
      id: "solar-board",
      title: "Solar board",
      tag: "Concept",
      year: "since 2026",
      paras: [
        "Solar board would run alongside the operational observatories for years and independently check the long-term stability of the records that density models take as input: the 10.7 cm flux (F10.7), used by NRLMSIS and most empirical models, and the 30 cm flux (F30), used by the research version of DTM2020. Both records rest on very few instruments. The first feasibility test is calibration: whether each band has an in-band reference stable enough to detect a slow drift.",
        "The idea is a ground network of low-cost dual-band receivers (2.8 GHz and 1.0 GHz) spread in longitude. The design target is at least two independent network measurements in each daily comparison window, not counting the operational observatory, so one outage still leaves a daily reading, though without a cross-check. Whether a layout meets that target year-round, given latitude, season and local horizons, is an early feasibility check. Two receivers that disagree cannot show which one drifted, so isolating a faulty unit needs a third measurement or an external reference: a separate feasibility question.",
        "I'm discussing it with research teams as a possible master's thesis.",
      ],
      questions: [
        "Which in-band reference can calibrate each band? GNSS signals sit outside both, so at most they could monitor the shared back-end stages, not each band's antenna and front end. The Moon is a candidate, but it is far fainter: with a microwave brightness temperature of roughly 220 K it gives about 0.3 sfu at 2.8 GHz and 0.04 sfu at 1.0 GHz, against quiet-Sun levels near 70 and 40 sfu, so about 200 and 900 times fainter. A low-cost antenna may not reach the precision needed, and the lunar brightness also varies with phase.",
        "How can each band reject interference? 1.0 GHz sits inside the 960–1215 MHz aeronautical radionavigation band (DME, secondary surveillance radar at 1030/1090 MHz), and 2.8 GHz inside the 2.7–2.9 GHz band used by air traffic control and weather radars. A spectrum survey at each candidate site would be an early test.",
        "What must the network resolve? The published records are daily values, and each band's reference product has its own sampling and averaging rules, which the network would have to reproduce. The design targets are then the smallest multi-year drift worth detecting and the number and longitude spacing of units that keep overlapping coverage while averaging independent site errors below the shared calibration floor.",
      ],
      summary: "A longitude-spread network of low-cost receivers to check the long-term stability of the solar radio flux records used by density models.",
      why: "If the long-term calibration of the F10.7 record drifted, the drift would leak through the solar adjustment, and part of the remaining slow density trend could be wrongly attributed to CO₂. A calibration error that every unit shares would not average out, so the in-band reference sources are the crux of the design.",
      stackLabel: "Planned toolset",
      stack: ["RF front-end design", "openEMS", "ngspice", "KiCad", "Python"],
      href: null,
    },
  ],

  photos: [
    { id: "eclipse", src: "img/eclipse-2026.jpg", alt: "The Moon's black disc during totality, ringed by the white, wispy inner corona of the Sun", title: "Total solar eclipse, 12 August 2026", text: "34 frames of 1/40 s, calibrated, aligned and stacked in Siril.", w: 1600, h: 1600 },
    { id: "ring", src: "img/diamond-ring-2026.jpg", alt: "The end of totality: a single brilliant point of sunlight on the Moon's edge beside the fading corona, the diamond ring", title: "Diamond ring, 12 August 2026", text: "A single 1/40 s frame at third contact, as the first sunlight returned.", w: 1200, h: 1200 },
    { id: "moon", src: "img/moon.jpg", alt: "The nearly full Moon against a black sky: dark maria, bright highlands and the rays of the crater Tycho", title: "The Moon, 31 August 2023", text: "A single 1/100 s frame at ISO 100 with a 300 mm lens, the evening after the August 2023 super blue moon, chosen as the sharpest of 14.", w: 460, h: 460 },
  ],
  // Earlier skies, from the 2019 summer placement and expedition listed under Experience.
  skies2019: {
    title: "Earlier skies: Teide Observatory and Morocco, 2019",
    intro: "From my summer placement at the Teide Observatory (Instituto de Astrofísica de Canarias), Tenerife, and the Shelios 2019 expedition to Morocco to observe the Perseids.",
    photos: [
      { id: "teide-trails", src: "img/teide-star-trails-2019.jpg", alt: "Circular star trails around the celestial pole above the tall white towers of the observatory's solar telescopes", title: "Star trails over the solar telescopes", text: "Teide Observatory, July 2019.", w: 1600, h: 1067 },
      { id: "teide-mw", src: "img/teide-milky-way-2019.jpg", alt: "The Milky Way rising above low telescope buildings and a dome on the dark ridge of the observatory", title: "The Milky Way over the observatory", text: "Teide Observatory, July 2019.", w: 1600, h: 1067 },
      { id: "teide-clouds", src: "img/teide-sea-of-clouds-2019.jpg", alt: "The Sun setting over a sea of clouds below the observatory, with a distant island on the horizon and a camera tripod in the foreground", title: "Sunset above the sea of clouds", text: "From about 2,400 m on Tenerife, July 2019. Canon EOS 200D, 18 mm.", w: 1600, h: 1067 },
      { id: "morocco-mw", src: "img/morocco-milky-way-2019.jpg", alt: "The Milky Way and the bright planet Jupiter above a dark mountain ridge, with a lamp-lit shrub in the foreground", title: "The Milky Way and Jupiter, Morocco", text: "A single 30 s exposure at ISO 1600 and 18 mm, August 2019.", w: 1600, h: 1067 },
    ],
  },
  // How the eclipse image was made; every number comes from the Siril project files.
  process: {
    title: "How the eclipse photo was made",
    camera: "Canon EOS 200D, ISO 100, 1/40 s per frame: 80 frames from second to third contact, about one minute of totality. The 34 consecutive mid-totality frames (20 to 53), away from the bright contact phases, were stacked.",
    steps: [
      { img: "img/process/1-frame.jpg", alt: "A single grainy frame of the eclipse: the dark lunar disc with a faint, noisy corona", title: "One frame", text: "A single 1/40 s exposure: the corona is there, but noisy." },
      { img: "img/process/2-drift.svg", alt: "A plot of the shift of each of the 34 frames in pixels relative to the reference frame, up to 50 pixels horizontally and 45 pixels vertically", title: "Drift between frames", text: "The disc drifted by up to 50 px horizontally and 45 px vertically from the reference frame (ringed in blue); Siril measured each frame's shift before stacking." },
      { img: "img/process/3-unaligned.jpg", alt: "The frames averaged without alignment: the lunar edge is doubled and the inner corona is blurred", title: "Stacked without alignment", text: "Averaging the same frames without the shifts smears the inner corona." },
      { img: "img/process/4-aligned.jpg", alt: "The final aligned stack: a sharp lunar edge and smooth, detailed coronal streamers", title: "Calibrated, aligned, stacked", text: "Bias, dark and flat calibration, 16,892 hot pixels corrected, then a sigma-clipped mean of the 34 aligned frames, shown in greyscale before the final colour balance and stretch." },
    ],
  },
  astroNotes: [
    { year: "2026", text: "An Earth time-lapse rebuilt from NASA's Artemis II ART002 photo sequence, with frame holds based on capture timestamps.", href: "https://github.com/Sergiogd112/MonshineLapse", linkLabel: "MonshineLapse on GitHub" },
  ],

  experience: [
    { when: "Feb–Jun 2025", what: "Computer vision intern", where: "UGIAT Technologies SL, Mollet del Vallès", note: "Built a video tool that pixelates only selected people (Python, OpenCV, Flask, Next.js)." },
    { when: "Sep–Dec 2024", what: "Student network engineer (collaboration scholarship)", where: "UPC EETAC, Department of Network Engineering", note: "Migrated a teaching network simulator from LXC to Docker, with a Go deployment CLI." },
    { when: "Summer 2019", what: "Research intern (pre-university summer placement)", where: "Instituto de Astrofísica de Canarias, Tenerife", note: "Prototyped an AI asteroid detector, then joined the Shelios 2019 expedition to observe the Perseids." },
  ],
  education: [
    { when: "2026–2028", ongoing: true, what: "Master's degree in Aerospace Engineering (in progress)", where: "UPC ESEIAAT, Terrassa", note: "120 ECTS; space specialisation planned for 2027–28.\nAutumn 2026: Radiofrequency and Communication Systems; Aerospace Vehicles; Air Transport and Navigation Systems.\nSpring 2027 (planned): Aerodynamics, Flight Mechanics and Orbital Mechanics; Rockets Combustion and Propulsion." },
    { when: "2020–2026", what: "Double bachelor's in Aerospace Systems Engineering and Telecommunications Systems Engineering", where: "UPC EETAC, Castelldefels", note: "367 ECTS; major in air navigation. Thesis 9.9/10." },
    { when: "2018–2020", what: "International Baccalaureate Diploma and Bachillerato (sciences)", where: "Aula Escola Europea, Barcelona" },
  ],
  // Milestones for timeline graphics (decimal years; end beyond the snapshot is planned).
  path: [
    { a: 2018.7, b: 2020.4, label: "IB Diploma", when: "2018–2020" },
    { a: 2020.7, b: 2026.5, label: "Double bachelor's, aerospace + telecom (UPC EETAC)", short: "Double bachelor's (UPC EETAC)", when: "2020–2026" },
    { a: 2026.1, b: 2026.5, label: "Bachelor's thesis on the thermosphere", when: "Feb–Jul 2026" },
    { a: 2026.7, b: 2028.5, label: "MSc Aerospace Engineering, UPC ESEIAAT", short: "MSc Aerospace (UPC ESEIAAT)", when: "2026–2028 (expected)" },
  ],
  awards: [
    { year: "2024", text: "Matrícula d'Honor (highest distinction) in Software Engineering Project and in Audiovisual Communication" },
    { year: "2018", text: "Cellex Foundation excellence scholarship" },
  ],
  languages: [
    { lang: "Spanish", level: "Native" },
    { lang: "Catalan", level: "Native" },
    { lang: "English", level: "C1 (TOEFL iBT 2026: 5.5/6)" },
    { lang: "French", level: "B1" },
    { lang: "Japanese", level: "A1" },
  ],
  skills: [
    { group: "Scientific computing", items: ["Python (NumPy, SciPy, Polars)", "Time-series and spectral analysis", "Causal discovery (PCMCI+, Tigramite)", "LaTeX"] },
    { group: "Space and aerospace", items: ["Atmosphere models (NRLMSIS, PyMSIS)", "Space-weather indices", "Air navigation and surveillance data (ASTERIX)"] },
    { group: "Software and systems", items: ["Rust", "Go", "TypeScript", "Docker", "Linux networking", "Git"] },
    { group: "Coursework tools", items: ["MATLAB", "C", "Antenna simulation (NEC-2, openEMS)", "ngspice", "KiCad", "Signal processing"] },
  ],
  interests: "astrophotography, competitive swimming (2010–2018, qualified for the Spanish national championships), scouting, and long rail trips across Europe.",
};

// Keep number ranges such as 1967–2019 or 5–6% on one line: add a word joiner after the en dash.
(() => {
  const nb = (o) => { for (const k in o) { const v = o[k];
    if (typeof v === "string") { if (!/^(href|src|img|cv|email|linkedin|github)$/.test(k)) o[k] = v.replace(/(\d)–(?=[\d+−])/g, "$1–\u2060").replace(/(\d) (?=(?:km|cm|mm|m|GHz|MHz|sfu|ppm|ECTS|px|s|K)\b)/g, "$1\u00a0"); }
    else if (v && typeof v === "object") nb(v); } };
  nb(window.PROFILE);
})();
// Escape helper shared by the drafts.
window.esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
// Solar board body as one string, for designs that render a single paragraph.
(() => { const sb = window.PROFILE.projects.find((p) => p.id === "solar-board"); sb.text = sb.paras.join(" "); })();
