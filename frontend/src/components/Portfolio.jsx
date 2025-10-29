export default function Portfolio() {
  const projects = [
    { img: "/assets/1.jpg", title: "Diamondpick" },
    { img: "/assets/2.jpg", title: "Skylux" },
    { img: "/assets/3.jpg", title: "Assetz Avatar" },
    { img: "/assets/4.jpg", title: "KFW" },
    { img: "/assets/5.jpg", title: "Namste" },
    { img: "/assets/6.jpg", title: "Taptic" },
  ];

  return (
    <section className="portfolio" id="portfolio" data-aos="fade-up">
      <h2>My Work</h2>
      <div className="portfolio-grid">
        {projects.map((p, i) => (
          <div className="portfolio-item" key={i}>
            <img src={p.img} alt={p.title} />
            <div>
              <h3>{p.title}</h3>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
