# Portfolio - Rohit Kumar Yadav

A modern, responsive personal portfolio built with React for showcasing my profile,
skills, qualifications, services, projects, and contact information.

The portfolio includes four selectable themes, animated skill indicators, project
cards, a qualification timeline, downloadable resume, social links, and a
Web3Forms-powered contact form.

## Preview

<p align="center">
  <img src="public/images/my.jpeg" alt="Rohit Kumar Yadav portfolio hero" width="280">
</p>

## Features

- Responsive single-page portfolio experience
- React Router navigation for Home, About, Services, Skills, Qualification,
  Projects, and Contact sections
- Midnight, Ocean, Light, and Sunset theme options
- Theme preference saved in local storage
- Animated linear and circular skill indicators
- Responsive project showcase with live demo and source-code links
- Timeline-based education and qualification section
- Downloadable resume/CV
- Web3Forms contact form
- Social and professional profile links
- Mobile-friendly navigation and layouts

## Pages and Sections

| Route | Section | Description |
| --- | --- | --- |
| `/home` | Home | Introduction, headline, resume actions, and social links |
| `/about` | About | Professional summary and profile image |
| `/services` | Services | Full-stack development and related services |
| `/skills` | Skills | Technical, MERN stack, and professional skills |
| `/qualification` | Qualification | Education and qualification timeline |
| `/project` | Projects | Selected development projects |
| `/contact` | Contact | Contact form and contact details |

The `/` route automatically redirects to `/home`.

## Tech Stack

- React 19
- React Router DOM 7
- Material UI
- Emotion
- Ant Design
- Bootstrap classes
- HTML5
- CSS3
- JavaScript (ES6+)
- Web3Forms
- Create React App

## Project Structure

```text
frontend/
├── public/
│   ├── images/          # Profile, portfolio, and project images
│   ├── resume.pdf       # Downloadable resume
│   ├── index.html
│   └── manifest.json
├── src/
│   ├── index.js         # Application entry point and routes
│   ├── index.css        # Global styles and themes
│   └── landingPage/
│       ├── Navbar.js
│       ├── Homepage.js
│       ├── Home/
│       ├── About/
│       ├── Services/
│       ├── Skills/
│       ├── Qualification/
│       ├── Project/
│       └── Contact/
├── package.json
└── package-lock.json
```

## Getting Started

### Prerequisites

- Node.js 18 or newer
- npm 9 or newer

### Installation

Clone the repository and enter the frontend directory:

```bash
git clone https://github.com/kumarrohit5010/Portfolio.git
cd Portfolio/frontend
npm install
```

### Run Locally

```bash
npm start
```

Open `http://localhost:3000` in a browser.

### Create a Production Build

```bash
npm run build
```

The optimized build is generated in the `build/` directory.

### Run Tests

```bash
npm test
```

## Customization

### Personal Information

Update personal details and social links in:

- `src/landingPage/Home/Home.js`
- `src/landingPage/About/About.js`
- `src/landingPage/Contact/Contact.js`

### Projects

Edit the `projects` array in
`src/landingPage/Project/Project.js`.

Each project uses:

- `title`
- `image`
- `alt`
- `description`
- `demo`
- `code`

Project images must be placed in `public/images/`.

### Skills

Skill values can be updated in:

- `src/landingPage/Skills/LinearProgress.js`
- `src/landingPage/Skills/CircularProgress.js`
- `src/landingPage/Skills/CircularProfSkills.js`

### Resume

Replace `public/resume.pdf` with your own resume.
The download filename is defined in `src/landingPage/ResumeBtn.js`.

### Themes

Theme variables and theme-specific styles are defined in `src/index.css`.
Theme choices are registered in `src/landingPage/Navbar.js`.

## Contact Form Configuration

The contact form submits to Web3Forms. To use the form with a new inbox:

1. Create an access key at [Web3Forms](https://web3forms.com/).
2. Replace the `access_key` value in
   `src/landingPage/Contact/Contact.js`.
3. Optionally add an email subject or redirect field to the form.

The current form requires a name, email, subject, topic, and message.

## Deployment

The project can be deployed on any static hosting platform that supports
single-page applications, including Vercel, Netlify, Render, or GitHub Pages.

For SPAs, configure the hosting provider to rewrite all routes to `index.html`.

Example build settings:

- Build command: `npm run build`
- Output directory: `build`
- Node.js: 18+

## Featured Projects

- [Project Inquiry Form](https://contact-form-tau-sandy.vercel.app/)
- [Frontend Signup Form](https://sign-up-login-page-rosy.vercel.app/)
- [Todo App](https://todo-app-theta-ivory-31.vercel.app/)
- [Weather Application](https://weather-application-ochre-delta.vercel.app/)
- [Lottery Game](https://lottery-game-navy-xi.vercel.app/)
- [WanderLust](https://wanderlust-kaf7.onrender.com/)
- [Stock Trading Platform](https://stockmarket-ry.vercel.app/)
- [LeadFlow CRM](https://leadflowcrm02.vercel.app/)
- [Cozy Cup Café](https://coozycups.vercel.app/)

## Author

**Rohit Kumar Yadav**

- Portfolio repository: [kumarrohit5010/Portfolio](https://github.com/kumarrohit5010/Portfolio)
- GitHub: [@kumarrohit5010](https://github.com/kumarrohit5010)
- LinkedIn: [Rohit Kumar Yadav](https://www.linkedin.com/in/rohit-kumar-yadav-79a9682a2/)
- Email: [sadhanrohit@gmail.com](mailto:sadhanrohit@gmail.com)

## License

This project is available for personal portfolio use. Add a license file if you
plan to distribute or reuse the project under specific terms.
