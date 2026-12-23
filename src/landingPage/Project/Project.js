import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";

export default function ImgMediaCard() {
  const projects = [
    {
      title: "Project Inquiry Form",
      image: "../images/contactForm.png",
      alt: "Project inquiry form",
      description: "A modern, responsive contact experience featuring real-time validation, secure message submission, interactive forms, and user-friendly notifications.",
      demo: "https://contact-form-tau-sandy.vercel.app/",
      code: "https://github.com/kumarrohit5010/Contact_form",
    },
    {
      title: "Frontend Signup Form",
      image: "../images/Signup.png",
      alt: "Frontend signup form",
      description: "A polished, responsive registration interface featuring intuitive input fields, real-time validation, secure form submission, and a seamless user experience.",
      demo: "https://sign-up-login-page-rosy.vercel.app/",
      code: "https://github.com/kumarrohit5010/SignUp_LoginPage",
    },
    {
      title: "ToDo App",
      image: "../images/todo.png",
      alt: "Todo application",
      description: "A modern productivity app featuring task creation, editing, deletion, completion tracking, and an intuitive, user-friendly interface.",
      demo: "https://todo-app-theta-ivory-31.vercel.app/",
      code: "https://github.com/kumarrohit5010/Todo_App",
    },
    {
      title: "Weather Application",
      image: "../images/weatherapp.png",
      alt: "Weather application",
      description: "A dynamic weather application providing real-time global weather updates, temperature, humidity, wind speed, and location-based forecasts.",
      demo: "https://weather-application-ochre-delta.vercel.app/",
      code: "https://github.com/kumarrohit5010/WeatherApplication",
    },
    {
      title: "Lottery Game",
      image: "../images/lottery.png",
      alt: "Lottery game",
      description: "An engaging number game featuring random number generation, interactive gameplay, dynamic state management, and instant result updates.",
      demo: "https://lottery-game-navy-xi.vercel.app/",
      code: "https://github.com/kumarrohit5010/Lottery_Game",
    },
    {
      title: "WanderLust",
      image: "../images/wanderLust.png",
      alt: "WanderLust property rental platform",
      description: "An Airbnb-inspired rental platform featuring property listings, detailed accommodation views, user authentication, booking management, and a seamless browsing experience.",
      demo: "https://wanderlust-kaf7.onrender.com",
      code: "https://github.com/kumarrohit5010/WanderLust",
    },
    {
      title: "Stock Trading Platform",
      image: "../images/zerodha1.png",
      alt: "Stock Trading Dashboard Interface",
      description: "A full-stack stock trading platform that enables users to explore stocks, monitor market performance, manage portfolios, and track investments through an interactive dashboard., detailed accommodation views, user authentication, booking management, and a seamless browsing experience.",
      demo: "https://stockmarket-ry.vercel.app/",
      code: "https://github.com/kumarrohit5010/Stock-Trading-Platform",
    },
    {
      title: "LeadFlow-Customer Relationship Management(CRM)",
      image: "../images/leadflowcrmdashboard.png",
      alt: "Lead Management CRM Dashboard",
      description: "LeadFlow CRM is a full-stack MERN application for managing customer inquiries, tracking leads, handling follow-ups, and monitoring business activities through a secure and interactive admin dashboard.",
      demo: "https://leadflowcrm02.vercel.app/",
      code: "https://github.com/kumarrohit5010/FUTURE_FS_02",
    },
    {
      title: "Cozy Cup Café - Full Stack Café Website",
      image: "../images/cozycups.png",
      alt: "Coozy Cups Cafe",
      description: "Developed a modern, responsive café website featuring an interactive menu, featured items, online table reservations, and customer inquiry management.",
      demo: "https://coozycups.vercel.app/",
      code: "https://github.com/kumarrohit5010/FUTURE_FS_03",
    },
    
  ];

  return (
    <section className="container project-section" aria-labelledby="projects-title">
      <h1 id="projects-title" className="serviceHeading section-heading">
        My <span>Projects</span>
      </h1>
      <p className="section-intro">A selection of applications focused on clean design and useful experiences.</p>
      <div className="row g-4 project-grid">
        {projects.map((project, index) => (
          <div className="col-12 col-md-6 col-lg-4" key={project.title}>
            <Card className="project-card" elevation={0}>
              <div className="project-image-wrap">
                <span className="project-index">0{index + 1}</span>
                <CardMedia
                  component="img"
                  className="project-image"
                  height="450"
                  image={project.image}
                  alt={project.alt}
                />
              </div>
              <div className="cardback project-card-content">
                <CardContent sx={{ p: 0 }}>
                  <Typography gutterBottom component="h2" className="project-title">
                    {project.title}
                  </Typography>
                  <Typography component="p" className="textProj">
                    {project.description}
                  </Typography>
                </CardContent>
                <CardActions className="project-actions" disableSpacing>
                  <Button
                    className="projBtn"
                    onClick={() => window.open(project.demo, "_blank", "noopener,noreferrer")}
                  >
                    View Project <span aria-hidden="true">↗</span>
                  </Button>
                  <Button
                    className="projBtn projBtn-secondary"
                    onClick={() => window.open(project.code, "_blank", "noopener,noreferrer")}
                  >
                    Source Code
                  </Button>
                </CardActions>
              </div>
            </Card>
          </div>
        ))}
      </div>
    </section>
  );
}
