import React from "react";

function Qualification() {
  const qualifications = [
    {
      school: "Nawayug Academy",
      level: "UP to SEE",
      detail: "Foundational education",
      url: "https://nawayug.edu.np/",
      year: "School",
      side: "left",
    },
    {
      school: "Greenland Secondary School",
      level: "+2",
      detail: "Higher secondary education",
      url: "https://greenlandcollege.edu.np/",
      year: "College",
      side: "right",
    },
    {
      school: "Purwanchal Engineering Campus-ERC",
      level: "Bachelor in Computer Engineering",
      detail: "Engineering and software development",
      url: "https://www.ioepc.edu.np/",
      year: "University",
      side: "left",
    },
  ];

  return (
    <section className="container qualification-section" aria-labelledby="qualification-title">
      <h1 id="qualification-title" className="serviceHeading section-heading">
        My <span>Qualification</span>
      </h1>
      <p className="section-intro">A learning journey focused on engineering, technology, and practical problem-solving.</p>
      <div className="qualification-timeline">
        {qualifications.map((item, index) => (
          <article className={`timeline-item timeline-${item.side}`} key={item.school}>
            <span className="timeline-marker" aria-hidden="true">{index + 1}</span>
            <div className="card boxQuali qualification-card">
              <div className="card-body">
                <div className="qualification-topline">
                  <span>{item.year}</span>
                  <span className="qualification-dot"></span>
                </div>
                <h5 className="card-title">{item.school}</h5>
                <p className="qualification-level">{item.level}</p>
                <p className="card-text">{item.detail}</p>
                <a href={item.url} target="_blank" rel="noopener noreferrer" className="btncsQuali">
                  <span className="qualiLabel">Visit Institution</span>
                  <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Qualification;
