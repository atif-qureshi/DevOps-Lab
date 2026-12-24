const fs = require('node:fs');
const path = require('node:path');
const { pages, projects } = require('../models/portfolio');

const views = path.join(__dirname, '..', 'views');
const readView = name => fs.readFileSync(path.join(views, name + '.html'), 'utf8').replace(/^\uFEFF/, '');
const escapeHtml = value => String(value).replace(/[&<>"']/g, char => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
})[char]);
const fill = (template, values) => template.replace(/\{\{(\w+)\}\}/g, (match, key) => values[key] ?? match);

function renderPage(urlPath) {
  const page = pages.find(item => item.path === urlPath);
  if (!page) return null;
  const navigation = pages.map(item => {
    const active = item.path === urlPath ? ' class="active" aria-current="page"' : '';
    return '<a href="' + item.path + '"' + active + '>' + item.label + '</a>';
  }).join('');
  let content = readView(page.view);
  if (page.view === 'projects') {
    const projectCards = projects.map((project, index) => fill(readView('projectCard'), {
      theme: escapeHtml(project.theme),
      number: String(index + 1).padStart(2, '0'),
      title: escapeHtml(project.title),
      description: escapeHtml(project.description),
      tags: project.tags.map(tag => '<span>' + escapeHtml(tag) + '</span>').join('')
    })).join('');
    content = fill(content, { projectCards });
  }
  if (page.view === 'contact') {
    content = fill(content, { contactEmail: escapeHtml(process.env.CONTACT_EMAIL || 'alex@example.com') });
  }
  return fill(readView('layout'), {
    title: escapeHtml(page.title + ' | ' + (process.env.SITE_NAME || 'Student Portfolio')),
    siteName: escapeHtml(process.env.SITE_NAME || 'Student Portfolio'),
    navigation,
    content
  });
}

module.exports = { renderPage };
