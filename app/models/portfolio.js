const pages = [
  { path: '/', label: 'Home', view: 'index', title: 'Portfolio' },
  { path: '/about', label: 'About', view: 'about', title: 'About' },
  { path: '/projects', label: 'Projects', view: 'projects', title: 'Projects' },
  { path: '/contact', label: 'Contact', view: 'contact', title: 'Contact' }
];

const projects = [
  { title: 'Portfolio Website', description: 'A multi-page portfolio with responsive navigation and reusable styles.', tags: ['HTML', 'CSS'], theme: 'art-a' },
  { title: 'Study Planner', description: 'A concept for organizing subjects, deadlines, and weekly study goals.', tags: ['Layout', 'UI Design'], theme: 'art-b' },
  { title: 'Campus Guide', description: 'A concept for a student guide featuring campus services and events.', tags: ['HTML', 'CSS'], theme: 'art-c' },
  { title: 'Weather Dashboard', description: 'A student project concept for displaying weather information.', tags: ['HTML', 'CSS'], theme: 'art-b' }
];

module.exports = { pages, projects };
