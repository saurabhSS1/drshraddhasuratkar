// ─────────────────────────────────────────────────────────────
//  SINGLE EDIT POINT — change text, links and numbers here.
//  Publications live in ./publications.ts
// ─────────────────────────────────────────────────────────────

export const site = {
  url: 'https://drshraddhasuratkar.com',
  name: 'Dr. Shraddha Sunil Suratkar',
  shortName: 'Dr. Shraddha Suratkar',
  displayName: 'Dr. Shraddha Sunil Suratkar (Shinde)',
  firstName: 'Shraddha',
  lastName: 'Suratkar',
  marriedName: 'Shinde',
  title: 'Assistant Professor (Regular – Class 1 Post)',
  department: 'Department of Computer Engineering & IT',
  institute: 'Veermata Jijabai Technological Institute (VJTI), Mumbai',
  instituteShort: 'VJTI Mumbai',
  instituteUrl: 'https://vjti.ac.in',
  roles: [
    'Assistant Professor, Computer Engineering & IT',
    'Associate Dean – Students Affairs',
    "Rector, Girls' Hostel",
  ],
  description:
    'Dr. Shraddha S. Suratkar — Assistant Professor of Computer Engineering & IT and Associate Dean (Students Affairs) at VJTI Mumbai. Researcher in cyber security, deepfake detection and explainable AI.',
  email: 'sssuratkar@ce.vjti.ac.in',
  address: {
    line1: 'Department of Computer Engineering & IT',
    line2: 'Veermata Jijabai Technological Institute',
    line3: 'H. R. Mahajani Road, Matunga, Mumbai 400019',
    mapUrl: 'https://maps.google.com/?q=Veermata+Jijabai+Technological+Institute+Matunga+Mumbai',
  },
  cvUrl: '/docs/Dr-Shraddha-Suratkar-CV.pdf',
  rotatingTopics: [
    'deepfake detection',
    'explainable AI',
    'cyber security',
    'intrusion behaviour',
    'threat intelligence',
  ],
  summary:
    'A dedicated academician and researcher with over a decade of teaching, research and institutional governance at VJTI Mumbai — spanning student-affairs leadership, hostel administration, accreditation (NAAC / NBA / Academic Audit) and the guidance of undergraduate, postgraduate and doctoral researchers.',
};

export const profiles = [
  { name: 'ORCID', id: '0000-0002-5983-0098', url: 'https://orcid.org/0000-0002-5983-0098' },
  { name: 'Scopus', id: '56126261500', url: 'https://www.scopus.com/authid/detail.uri?authorId=56126261500' },
  { name: 'Google Scholar', id: 'mr7u430AAAAJ', url: 'https://scholar.google.com/citations?hl=en&user=mr7u430AAAAJ&view_op=list_works&sortby=pubdate' },
  { name: 'Web of Science', id: 'GPK-0278-2022', url: 'https://www.webofscience.com/wos/author/record/GPK-0278-2022' },
  { name: 'Vidwan', id: '288803', url: 'https://vidwan.inflibnet.ac.in/profile/288803' },
];

export const stats = [
  { value: 8, suffix: '', label: 'Scopus & SCI journal publications' },
  { value: 16, suffix: '+', label: 'Conference presentations', note: '15+ international' },
  { value: 73, suffix: '', label: 'Projects guided', note: '30 B.Tech · 40 M.Tech · 3 Ph.D.' },
  { value: 10, suffix: '+', label: 'Years of teaching & research' },
  { value: 30, suffix: '+', label: 'Workshops, FDPs & STTPs attended' },
  { value: 27, suffix: '', label: 'Events organised', note: '18 workshops · 5 coord. · 4 conf.' },
  { value: 20, suffix: '+', label: 'Departmental guest lectures organised' },
  { value: 5, suffix: '+', label: 'Years in hostel & student-affairs leadership' },
];

export const qualifications = [
  { degree: 'Ph.D.', field: 'Computer Engineering', place: 'Veermata Jijabai Technological Institute (VJTI), Mumbai' },
  { degree: 'M.E.', field: 'Computer Engineering', place: 'Savitribai Phule Pune University' },
  { degree: 'B.E.', field: 'Computer Engineering', place: 'Savitribai Phule Pune University' },
];

export const appointments = [
  { role: 'Associate Dean – Students Affairs', org: 'VJTI, Mumbai', tenure: 'July 2026 – Present', current: true },
  { role: "Rector, Girls' Hostel", org: 'VJTI, Mumbai · 5+ years in total', tenure: '2016 – 2018 · 2023 – Present', current: true },
  { role: 'Assistant Professor (Regular – Class 1 Post)', org: 'Dept. of Computer Engineering & IT, VJTI', tenure: '30 June 2016 – Present', current: true },
];

export const researchAreas = [
  {
    key: 'cyber',
    title: 'Cyber Security',
    blurb: 'Intrusion behaviour modelling, anomaly detection through system-call analysis, adaptive honeypots and forensic analysis of database attacks.',
    icon: 'shield',
  },
  {
    key: 'threat',
    title: 'AI-driven Threat Detection & Databases',
    blurb: 'Deep-learning detectors for manipulated video and audio, predictive models for industrial control systems, and secure, well-designed data systems.',
    icon: 'radar',
  },
  {
    key: 'xai',
    title: 'Explainable AI',
    blurb: 'Making detection models accountable — comparing explanation techniques so that a "fake" verdict comes with evidence a human can inspect.',
    icon: 'lens',
  },
];

// Research threads used to tag & filter publications
export const threads = [
  { key: 'deepfake', label: 'Deepfake detection' },
  { key: 'intrusion', label: 'Intrusion & anomaly detection' },
  { key: 'xai', label: 'Explainable AI' },
  { key: 'applied', label: 'Applied ML & vision' },
  { key: 'forensics', label: 'Database forensics' },
];

export const courses = [
  { name: 'Database Management Systems', tag: 'DBMS', icon: 'db' },
  { name: 'Programming & Problem Solving', sub: 'Object Oriented Programming with C++', tag: 'C++', icon: 'braces' },
  { name: 'Program Development Laboratory', sub: 'Python', tag: 'PY', icon: 'terminal' },
  { name: 'Discrete Mathematics', tag: 'DM', icon: 'graph' },
  { name: 'Data Structures and Algorithms', tag: 'DSA', icon: 'tree' },
  { name: 'Operating Systems', tag: 'OS', icon: 'chip' },
];

export const guidance = [
  { level: 'B.Tech projects', count: 30 },
  { level: 'M.Tech projects', count: 40 },
  { level: 'Ph.D. scholars (ongoing)', count: 3 },
];

export const studentLeadership = [
  { role: 'Faculty Advisor', what: 'Community of Coders (CoC)', when: '' },
  { role: 'Faculty Advisor', what: 'Indoor Sports — Chess', when: '2026' },
  { role: 'Faculty Advisor', what: 'Enthusia', when: '2025–26' },
  { role: 'President & Faculty Advisor', what: 'ISA-VJTI Student Chapter — organised flagship event MANTHAN 2023', when: '2021–2023' },
  { role: 'Faculty Coordinator', what: 'Technical Section — NIRMAN 2020; organised student industrial visit to BARC, Mumbai', when: '2020' },
  { role: 'Faculty Advisor', what: 'Social Group Activities — Fine Arts & Performing Arts', when: 'AY 2017–18' },
  { role: 'Mentor', what: 'First-Year B.Tech Computer Engineering Programme', when: '2025 & 2026' },
  { role: 'Coach', what: 'ICPC Asia West Online Round, Amritapuri Region', when: '2026' },
  { role: 'Organiser', what: 'POSH Session for Girl Students', when: '2025' },
];

export const qualityAssurance = [
  { role: 'Coordinator', what: 'Departmental NAAC & NBA — B.Tech Computer Engineering & Information Technology programmes' },
  { role: 'Coordinator', what: 'Departmental Academic Audit, Computer Engineering & IT (2023 & 2026)' },
  { role: 'SPOC', what: 'VJTI – Smart India Hackathon 2026' },
  { role: 'Marshal', what: 'VJTI Convocation, every year' },
  { role: 'Committee Member', what: 'First-Year B.Tech & M.Tech Admissions (AY 2017–18, 2018–19, 2022–23, 2023–24)' },
];

export const committees = [
  'Institute Scholarship Committee',
  'Grievance Redressal Committee (Students)',
  'Internal Complaints Committee (ICC / IC)',
  'Anti-Ragging Committee',
  'Anti-Drugs Committee',
  'Department Purchase Committee',
  'Physical Stock Verification Committee',
  'Interview Panel — Counsellor for Students & Staff',
  'VJTI Jayanti Celebration',
  'Student Medical Facility',
  'Flag Hoisting Committee',
  'External Expert — Hostel Recruitment Selection Panel',
];

export const externalService = [
  { role: 'Member', what: 'Verification Committee, State CET Cell, Mumbai', when: 'Aug 2026' },
  { role: 'Venue Officer', what: 'State CET Cell exams — MAH-MCA-CET, MAH-MBA/MMS-CET, MAH-B.HMCT/BCA/BBA/BMS/BBM-CET, Govt. of Maharashtra', when: '2023 – 2026' },
  { role: 'Assistant Presiding Officer', what: 'Brihanmumbai Municipal Corporation (BMC) Elections', when: '2025' },
  { role: 'Peer Reviewer', what: 'Springer journals', when: '' },
  { role: 'Guest Lecturer & Paper Setter', what: 'M.Tech Cyber Security, Dr. Babasaheb Ambedkar Technological University, Lonere', when: 'Jan – May 2023' },
  { role: 'ESE Question Paper Auditor', what: 'Sardar Patel Institute of Technology (SPIT), Mumbai', when: 'AY 2021–22 & 2022–23' },
  { role: 'Invited Speaker', what: 'Cyber Security under TEQIP-III, Dr. B.A.T.U., Lonere', when: 'Oct 2020' },
  { role: 'DTE-appointed Scrutiny Officer', what: 'Degree merit-list verification, Regional Office, Bandra', when: '2017 onwards' },
  { role: 'Sub-Liaisoning Officer', what: 'MHT-CET Admissions', when: '2016–17 & 2017–18' },
  { role: 'Invited Judge', what: "'ELECHROMA', PRAGYYA 2017 national technical fiesta, SGGSIE&T, Nanded", when: '2017' },
  { role: 'External / Internal Examiner', what: 'SPPU Practical & Oral Examinations', when: '2015–16' },
];

export const honours = [
  { year: '2026', items: [
    { t: 'Felicitated by the Hon\'ble Director, VJTI, for dedicated service to hostel affairs', d: '15 August 2026', kind: 'award' },
    { t: 'Coach — ICPC Asia West Online Round, Amritapuri Region', kind: 'award' },
    { t: 'Two-week FDP — Cybersecurity Intelligence & Ethical Hacking Practices', d: 'EICTA Consortium · 4–15 May', kind: 'fdp' },
  ]},
  { year: '2024', items: [
    { t: 'Certificate of Appreciation — Best Teacher Award, by the Director, VJTI', d: '15 September 2024', kind: 'award' },
    { t: 'Certified Ethical Hacker (CEH)', d: 'EC-Council', kind: 'cert' },
  ]},
  { year: '2023', items: [
    { t: 'Certificate of Appreciation — Best Teacher Award, by the Director, VJTI', d: '15 September 2023', kind: 'award' },
    { t: 'Two-week FDP on Advanced Pedagogy & one-week FDP on ICT Tools for Teaching', d: 'NITTTR Kolkata', kind: 'fdp' },
    { t: "Professional Development Programme — 'Quality Assurance through NAAC Accreditation'", d: 'NITTTR Chennai at VJTI', kind: 'fdp' },
  ]},
  { year: '2022', items: [
    { t: 'One-month Industrial Training in Amazon Web Services (AWS)', d: 'NSIC, Govt. of India', kind: 'cert' },
    { t: 'The Ultimate MySQL Bootcamp', d: 'Udemy', kind: 'cert' },
  ]},
  { year: '2021', items: [
    { t: 'Certified Ethical Hacker (CEH)', d: 'EC-Council', kind: 'cert' },
    { t: 'Completed 8 modules of the AICTE NITTTR Programme', kind: 'fdp' },
    { t: 'MySQL – A Practical Approach', d: 'E&ICT Academy, IIT Kanpur', kind: 'cert' },
  ]},
  { year: '2020', items: [
    { t: 'SWAYAM — Digital Transformation in Teaching-Learning Process', kind: 'cert' },
    { t: 'IBM Digital Badge — Introduction to Cybersecurity Tools & Cyber Attacks', kind: 'cert' },
    { t: 'Coursera courses in Python, SQL, cybersecurity, deepfakes with Keras and data science', kind: 'cert' },
  ]},
  { year: '2019', items: [
    { t: 'IBM Data Scientist Mastery Award for Professionals 2017–19', kind: 'award' },
    { t: '12-week Deep Learning course', d: 'IIT Bombay', kind: 'cert' },
  ]},
  { year: '2017–18', items: [
    { t: 'NPTEL — Database Management Systems; Introduction to Research', d: 'MHRD, Govt. of India', kind: 'cert' },
  ]},
];

export const memberships = [
  { name: 'IEEE', full: 'Institute of Electrical and Electronics Engineers', grade: 'Member' },
  { name: 'ISA', full: 'International Society of Automation', grade: 'Senior Member' },
  { name: 'CSI', full: 'Computer Society of India', grade: 'Life Member' },
  { name: 'ISTE', full: 'Indian Society for Technical Education', grade: 'Life Member' },
  { name: 'IEI', full: 'Institution of Engineers (India)', grade: 'Member' },
];

export const socialService = [
  { t: "Active sponsor — 'Nanhi Kali' girl-child education", d: 'K. C. Mahindra Education Trust' },
  { t: 'Active donor — daily school meal programme', d: 'Feeding India by Zomato' },
  { t: 'Blood donor', d: 'VJTI Mumbai blood-donation drives' },
];

export const gallery = [
  { src: '/images/gallery/felicitation.webp', w: 1152, h: 768, title: 'Felicitated by the Hon\'ble Director', caption: 'Honoured for dedicated service to VJTI hostels, 2026' },
  { src: '/images/gallery/sih-spoc.webp', w: 1280, h: 960, title: 'Smart India Hackathon 2026', caption: 'As VJTI-SIH SPOC with student teams at the institute-level round' },
  { src: '/images/gallery/orientation.webp', w: 1179, h: 783, title: 'Orientation Programme 2026', caption: 'With institute leadership welcoming the new batch' },
  { src: '/images/gallery/farewell.webp', w: 960, h: 1280, title: 'Farewell 2026', caption: 'Seeing off a graduating batch' },
  { src: '/images/gallery/posh-session.webp', w: 1280, h: 960, title: 'POSH awareness session', caption: 'Organised for girl students, under the Jijamata bust at VJTI' },
  { src: '/images/gallery/ganpati.webp', w: 864, h: 1152, title: 'Ganpati at VJTI hostels', caption: 'Celebrations with the hostel team, 2026' },
];

export const designer = {
  name: 'Saurabh Suratkar',
  phone: '+91 96893 67358',
  phoneRaw: '+919689367358',
  email: 'suratkarsaurabh@gmail.com',
};
