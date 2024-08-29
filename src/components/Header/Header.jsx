import { Link } from "react-router-dom";
import "./Header.scss";
import PropTypes from "prop-types";
import { Link as ScrollLink } from "react-scroll";
import { useState, useEffect } from "react";

const Header = () => {
  const [mobileToggle, setMobileToggle] = useState(false);
  const [hasScrolled, setHasScrolled] = useState(false);

  const handleToggleMenu = () => {
    setMobileToggle(!mobileToggle);
  };

  useEffect(() => {
    const handleScroll = () => {
      setHasScrolled(window.scrollY > 0);
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header className={`st-site-header st-style1 st-sticky-header ${hasScrolled ? 'st-sticky-active' : ''}`}>
      <div className="st-main-header">
        <div className="container">
          <div className="st-main-header-in">
            <div className="st-main-header-left">
              <Link className="st-site-branding" to="/" id="hero">
                {/* <img src="/images/logo.png" alt="KevinSidd" /> */}
                <h1>KS.</h1>
              </Link>
            </div>
            <div className="st-main-header-right">
              <div className="st-nav">
                <ul
                  className="st-nav-list st-onepage-nav"
                  style={{ display: `${mobileToggle ? "block" : "none"}` }}
                >
                  <li>
                    <ScrollLink
                      to="home"
                      spy={true}
                      smooth={true}
                      offset={-80}
                      duration={500}
                      onClick={() => setMobileToggle(false)}
                    >
                      Home
                    </ScrollLink>
                  </li>
                  <li>
                    <ScrollLink
                      to="about"
                      spy={true}
                      smooth={true}
                      offset={-80}
                      duration={500}
                      onClick={() => setMobileToggle(false)}
                    >
                      About
                    </ScrollLink>
                  </li>
                  <li>
                    <ScrollLink
                      to="services"
                      spy={true}
                      smooth={true}
                      offset={-80}
                      duration={500}
                      onClick={() => setMobileToggle(false)}
                    >
                      Domains
                    </ScrollLink>
                  </li>
                  <li>
                    <ScrollLink
                      to="skills"
                      spy={true}
                      smooth={true}
                      offset={-80}
                      duration={500}
                      onClick={() => setMobileToggle(false)}
                    >
                      Skills
                    </ScrollLink>
                  </li>
                  <li>
                    <ScrollLink
                      to="contact"
                      spy={true}
                      smooth={true}
                      offset={-80}
                      duration={500}
                      onClick={() => setMobileToggle(false)}
                    >
                      Contact
                    </ScrollLink>
                  </li>
                </ul>
                <div
                  className={`st-munu-toggle ${
                    mobileToggle ? "st-toggle-active" : ""
                  } `}
                  onClick={handleToggleMenu}
                >
                  <span></span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

Header.propTypes = {
  data: PropTypes.object,
};

export default Header;
