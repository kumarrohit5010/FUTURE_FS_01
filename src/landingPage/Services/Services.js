import React from "react";
import { Link } from "react-router-dom";

function Services() {
  const services = [
    {
      icon: "🧑🏽‍💻",
      title: "Full Stack Web Development",
      text: "Build complete web applications using MongoDB, Express.js, React.js, and Node.js with scalable architecture and modern UI.",
    },
    {
      icon: "fa-solid fa-code",
      title: "Frontend Development",
      text: "Create responsive and interactive user interfaces using React.js, Bootstrap, Tailwind CSS, HTML, CSS, and JavaScript.",
    },
    {
      icon: "⚙️",
      title: "Backend & API Development",
      text: "Develop secure RESTful APIs, authentication systems, and server-side logic using Node.js and Express.js.",
    },
    {
      icon: "🗄️",
      title: "Database Design & Management",
      text: "Design and manage MongoDB databases with optimized schemas, indexing, and efficient data handling.",
    },
    {
      icon: "🔒",
      title: "Authentication & Security",
      text: "Implement JWT authentication, role-based access control, password encryption, and secure user management.",
    },
    {
      icon: "🛒",
      title: "E-Commerce Development",
      text: "Build online stores with product management, shopping carts, payment integration, and order tracking.",
    },
    {
      icon: "👤",
      title: "Dashboard & Admin Panels",
      text: "Create powerful admin dashboards with analytics, charts, user management, and data visualization.",
    },
    {
      icon: "☁️",
      title: "Deployment & Maintenance",
      text: "Deploy applications on cloud platforms and provide ongoing updates, optimization, and bug fixes.",
    },
    {
      icon: "🚀",
      title: "Performance Optimization",
      text: "Optimize web applications for faster loading, better user experience, SEO improvement, and scalable performance.",
    },
  ];

  return (
    <section className="container servicemargin" aria-labelledby="services-title">
      <h1 id="services-title" className="serviceHeading section-heading">
        My <span>Services</span>
      </h1>
      <p className="section-intro">Solutions designed to turn ideas into polished, reliable digital products.</p>
      <div className="row g-4 service-grid">
        {services.map((service, index) => (
          <div className="col-12 col-md-6 col-lg-4" key={service.title}>
            <article className="card box service-card">
              <div className="card-body">
                <div className="iconsServ">
                  <span className="service-icon" aria-hidden="true">
                    {service.icon.startsWith("fa-") ? <i className={service.icon}></i> : service.icon}
                  </span>
                </div>
                <span className="service-number">0{index + 1}</span>
                <h5 className="card-title">{service.title}</h5>
                <p className="card-text">{service.text}</p>
                <Link to="/contact" className="btncsServ">
                  Discuss Project <span aria-hidden="true">↗</span>
                </Link>
              </div>
            </article>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Services;
