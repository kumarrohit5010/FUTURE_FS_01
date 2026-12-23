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
      description: "A modern, responsive contact experience with real-time validation and secure message submission.",
      demo: "https://contact-form-tau-sandy.vercel.app/",
      code: "https://github.com/kumarrohit5010/Contact_form",
    },
    {
      title: "Frontend Signup Form",
      image: "../images/Signup.png",
      alt: "Frontend signup form",
      description: "A polished registration interface with intuitive fields, responsive layouts, and smooth validation.",
      demo: "https://sign-up-login-page-rosy.vercel.app/",
      code: "https://github.com/kumarrohit5010/SignUp_LoginPage",
    },
    {
      title: "ToDo App",
      image: "../images/todo.png",
      alt: "Todo application",
      description: "A focused productivity app for creating, editing, deleting, and tracking daily tasks.",
      demo: "https://todo-app-theta-ivory-31.vercel.app/",
      code: "https://github.com/kumarrohit5010/Todo_App",
    },
    {
      title: "Weather Application",
      image: "../images/weatherapp.png",
      alt: "Weather application",
      description: "Real-time weather updates for worldwide locations, including temperature, humidity, and wind.",
      demo: "https://weather-application-ochre-delta.vercel.app/",
      code: "https://github.com/kumarrohit5010/WeatherApplication",
    },
    {
      title: "Lottery Game",
      image: "../images/lottery.png",
      alt: "Lottery game",
      description: "An interactive number game with random results and lively state management.",
      demo: "https://lottery-game-navy-xi.vercel.app/",
      code: "https://github.com/kumarrohit5010/Lottery_Game",
    },
    {
      title: "WanderLust",
      image: "../images/wanderLust.png",
      alt: "WanderLust property rental platform",
      description: "An Airbnb-inspired rental platform for exploring properties, viewing details, and managing stays.",
      demo: "https://wanderlust-kaf7.onrender.com",
      code: "https://github.com/kumarrohit5010/WanderLust",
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
                  height="240"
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
