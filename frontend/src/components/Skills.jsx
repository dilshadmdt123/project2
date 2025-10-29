export default function Skills() {
  const skills = [
    { icon: "fab fa-html5", name: "HTML" },
    { icon: "fab fa-css3-alt", name: "CSS" },
    { icon: "fab fa-bootstrap", name: "Bootstrap" },
    { icon: "fab fa-js-square", name: "JavaScript" },
    { icon: "fab fa-node", name: "Node.js" },
    { icon: "fab fa-react", name: "React" },
    { icon: "fas fa-database", name: "MySQL" },
    { icon: "fas fa-database", name: "MongoDB" },
    { icon: "fab fa-php", name: "Laravel" },
    { icon: "fab fa-php", name: "CodeIgniter" },
    { icon: "fab fa-wordpress", name: "WordPress" },
    { icon: "fas fa-chalkboard-teacher", name: "Moodle" },
  ];

  return (
    <section className="skills" id="skills" data-aos="fade-up">
      <h2>My Skills</h2>
      <div className="skills-container">
        {skills.map((skill, i) => (
          <div className="skill" key={i}>
            <i className={skill.icon}></i>
            <p>{skill.name}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
