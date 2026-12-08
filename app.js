const express = require('express');
const path = require('path');
const projects = require('./data/projects.json');

const app = express();
const port = process.env.PORT || 3000;
const navItems = [
  { label: 'About', href: '/about' },
  { label: 'Work', href: '/projects' },
  { label: 'Writing', href: '/blog' },
  { label: 'Contact', href: '/contact' }
];

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.urlencoded({ extended: false, limit: '10kb' }));
app.use(express.static(path.join(__dirname, 'public')));

app.use((req, res, next) => {
  res.locals.currentPath = req.path;
  res.locals.navItems = navItems;
  res.locals.siteName = 'LEANG Sivming';
  next();
});

app.get('/', (req, res) => {
  res.render('home', {
    title: 'Thoughtful digital experiences',
    featuredProjects: projects.filter((project) => project.featured)
  });
});

app.get('/about', (req, res) => {
  res.render('about', { title: 'A little about me' });
});

app.get('/projects', (req, res) => {
  res.render('projects', { title: 'Selected work', projects });
});

app.get('/projects/:slug', (req, res) => {
  const project = projects.find((item) => item.slug === req.params.slug);
  if (!project) {
    return res.status(404).render('404', { title: 'Page not found' });
  }
  return res.render('project-detail', { title: project.title, project });
});

app.get('/skills', (req, res) => {
  res.render('skills', { title: 'Tools of the trade' });
});

app.get('/blog', (req, res) => {
  res.render('blog', {
    title: 'Notes from the process',
    posts: [
      {
        date: 'May 18, 2025',
        category: 'Design',
        title: 'Good interfaces make room to breathe',
        excerpt: 'A few notes on whitespace, hierarchy, and why restraint is a useful design skill.'
      },
      {
        date: 'April 02, 2025',
        category: 'Learning',
        title: 'Building in public, one small project at a time',
        excerpt: 'What I learned from turning a classroom idea into something people can actually use.'
      },
      {
        date: 'February 11, 2025',
        category: 'Development',
        title: 'Making multilingual products feel natural',
        excerpt: 'Practical details that make a product more welcoming across languages and scripts.'
      }
    ]
  });
});

app.get('/resume', (req, res) => {
  res.render('resume', { title: 'Experience & education' });
});

app.get('/contact', (req, res) => {
  res.render('contact', {
    title: 'Let’s make something useful',
    status: req.query.sent === '1' ? 'sent' : null,
    error: null
  });
});

app.post('/contact', async (req, res) => {
  const name = String(req.body.name || '').trim();
  const email = String(req.body.email || '').trim();
  const message = String(req.body.message || '').trim();
  const honeypot = String(req.body.company || '').trim();
  const renderError = (error) => res.status(400).render('contact', {
    title: 'Let’s make something useful',
    status: null,
    error
  });

  if (honeypot) {
    return res.redirect('/contact?sent=1');
  }
  if (!name || name.length > 100 || !email || email.length > 254 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      !message || message.length > 5000) {
    return renderError('Please enter a valid name, email, and message (up to 5,000 characters).');
  }

  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, CONTACT_EMAIL } = process.env;
  if (!SMTP_HOST || !SMTP_PORT || !SMTP_USER || !SMTP_PASS || !CONTACT_EMAIL) {
    return res.status(503).render('contact', {
      title: 'Let’s make something useful',
      status: null,
      error: 'The contact form is not configured yet. Please email leangsivming5@gmail.com instead.'
    });
  }

  try {
    const nodemailer = require('nodemailer');
    const transporter = nodemailer.createTransport({
      host: SMTP_HOST,
      port: Number(SMTP_PORT),
      secure: Number(SMTP_PORT) === 465,
      auth: { user: SMTP_USER, pass: SMTP_PASS }
    });
    await transporter.sendMail({
      from: `"Portfolio contact" <${SMTP_USER}>`,
      to: CONTACT_EMAIL,
      replyTo: { name, address: email },
      subject: `Portfolio message from ${name}`,
      text: `From: ${name} <${email}>\n\n${message}`
    });
    return res.redirect('/contact?sent=1');
  } catch (error) {
    console.error('Unable to send contact form email:', error.message);
    return res.status(502).render('contact', {
      title: 'Let’s make something useful',
      status: null,
      error: 'Your message could not be sent right now. Please try again later.'
    });
  }
});

app.use((req, res) => {
  res.status(404).render('404', { title: 'Page not found' });
});

app.listen(port, () => {
  console.log(`Portfolio listening on port ${port}`);
});
