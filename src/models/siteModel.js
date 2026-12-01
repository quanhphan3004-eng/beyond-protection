// Model: site-wide data used to render the page (metadata, navigation, chapters).
const fs = require('fs');
const path = require('path');

const meta = {
  lang: 'en-AU',
  title: 'Beyond Protection | The Invisible Art of Care',
  description:
    "Beyond Protection — an interactive academic exploration of young children's safety, health, nutrition, wellness and wellbeing.",
  robots: 'noindex,nofollow',
  brand: 'Beyond Protection.',
  tagline: 'THE INVISIBLE ART OF CARE',
};

// Chapters in page order. Each id maps to src/views/sections/<id>.ejs.
// inNav: shown in the desktop nav bar (all chapters appear in the mobile menu).
const chapters = [
  { id: 'home', label: 'Home', inNav: true },
  { id: 'journey', label: 'Journey', inNav: true },
  { id: 'framework', label: 'Framework', inNav: true },
  { id: 'safety', label: 'Safety', inNav: true },
  { id: 'health', label: 'Health', inNav: true },
  { id: 'nutrition', label: 'Nutrition', inNav: true },
  { id: 'lab', label: 'Decision Lab', inNav: true },
  { id: 'reflection', label: 'Reflection', inNav: true },
  { id: 'evidence', label: 'Evidence', inNav: true },
  { id: 'images', label: 'Image credits', inNav: false },
];

// Menu order differs from page order (Evidence is listed before Reflection).
const menuOrder = ['home', 'journey', 'framework', 'safety', 'health', 'nutrition', 'lab', 'evidence', 'reflection', 'images'];

// Optional images: drop the files into public/images/ with these names.
// Until they exist, the card shows initials / the institution name instead.
const imagesDir = path.join(__dirname, '..', '..', 'public', 'images');
const optionalImage = file => (fs.existsSync(path.join(imagesDir, file)) ? `/images/${file}` : null);

const author = {
  name: 'Phan Quynh Anh',
  initials: 'QA',
  studentId: 'IKO3016030',
  program: 'Master of Teaching (Early Childhood)',
  photoFile: 'author.jpg',
};

const assessment = {
  institution: 'Ikon Institute of Australia',
  logoFile: 'ikon-logo.png',
  code: 'EPRO501 · Assessment 3',
  course: 'Early Childhood Education and Care in the Australian Context',
  title: 'Multimodal text · Beyond Protection: The Invisible Art of Care',
  note: 'Student work · Not an official institutional publication',
};

const footer = {
  course: 'EPRO501 · Assessment 3 · Beyond Protection',
  note: 'Private assessment review · sources and image credits included',
  pdf: {
    href: '/docs/EPRO501_A3_Beyond_Protection_Submission_Master.pdf',
    filename: 'EPRO501_A3_Beyond_Protection_Submission_Master.pdf',
  },
};

function getMenu() {
  return menuOrder.map(id => chapters.find(c => c.id === id));
}

function getHomePage() {
  const menu = getMenu();
  return {
    meta,
    chapters,
    navItems: menu.filter(c => c.inNav),
    menuItems: menu,
    footer,
    author: { ...author, photo: optionalImage(author.photoFile) },
    assessment: { ...assessment, logo: optionalImage(assessment.logoFile) },
  };
}

module.exports = { getHomePage };
