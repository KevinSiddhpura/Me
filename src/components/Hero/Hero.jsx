import PropTypes from "prop-types";
import "./Hero.scss";
import { Icon } from "@iconify/react";
import parser from "html-react-parser";
import { useEffect } from "react";

const Hero = ({ data, socialData }) => {
  const { description, title, bgImgLink } = data;

  useEffect(() => {
    const handleScroll = () => {
      const scrollValue = window.scrollY;
      const heroElements = document.querySelector(".st-hero .st-hero-img");
      if (heroElements) {
        heroElements.style.right = `${scrollValue * -0.1}px`;
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <section
      id="home"
      className="st-hero st-style2 st-bg "
      style={{ backgroundImage: `url(${bgImgLink})` }}
    >
      <div className="st-height-b80 st-height-lg-b80"></div>
      <div className="container">
        <div className="st-hero-text">
          <h1
            data-aos="fade-up"
            data-aos-duration="800"
            data-aos-delay="300"
            className="aos-init aos-animate"
          >
            Hi, I am
            <span> {title}</span>
          </h1>
          <p
            data-aos="fade-up"
            data-aos-duration="800"
            data-aos-delay="400"
            className="aos-init aos-animate"
          >
            {parser(description)}
          </p>
        </div>
        <div
          className="st-hero-social-links aos-init aos-animate"
          data-aos="fade-up"
          data-aos-duration="800"
          data-aos-delay="500"
        >
          <a className="st-social-btn" href="https://instagram.com/siddhpurakevin">
            <span className="st-social-icon">
              <Icon icon={`fa6-brands:instagram`} />
            </span>
          </a>
          <a
            className="st-social-btn"
            href="https://discord.com/users/730615970074329142"
          >
            <span className="st-social-icon">
              <Icon icon={`fa6-brands:discord`} />
            </span>
          </a>
          <a className="st-social-btn" href="https://github.com/KevinSiddhpura">
            <span className="st-social-icon">
              <Icon icon={`fa6-brands:github`} />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
};

Hero.propTypes = {
  data: PropTypes.object,
  socialData: PropTypes.array,
};

export default Hero;
