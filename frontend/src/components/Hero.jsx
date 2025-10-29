import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";
import profile from "/assets/Dhilshadh.jpeg";

export default function Hero() {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <section className="hero" id="hero" data-aos="fade-up">
      <img src={profile} alt="My Photo" />
      <div>
        <h2>
          Hi, I'm Dhilshadh
          <br />
          Web Developer
        </h2>
        <p>
          5 years of experience in website development with expertise in modern
          technologies and frameworks.
        </p>
      </div>
    </section>
  );
}
