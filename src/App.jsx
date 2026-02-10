import NavBar from "./components/NavBar";
import DataBiz from "./assets/images/client-databiz.svg";
import Audio from "./assets/images/client-audiophile.svg";
import Meet from "./assets/images/client-meet.svg";
import Maker from "./assets/images/client-maker.svg";
import Hero from "./assets/images/image-hero-desktop.png";

import "./App.css";

function App() {
  return (
    <div className="main">
      <NavBar />
      <div className="section-one">
        <div className="hero">
          <div className="headings">
            <h1 className="header">Make </h1>
            <h1 className="header">remote work</h1>
          </div>

          <p className="tag">
            Get your team in sync, no matter your location.Streamline processes,
            create team rituals, and watch produtivity soar.
          </p>

          <button className="cta">Learn more</button>

          <div className="partners">
            <img src={DataBiz} alt="databiz logo" />
            <img src={Audio} alt="audiophile logo" />
            <img src={Meet} alt="meet logo" />{" "}
            <img src={Maker} alt="maker logo" />
          </div>
        </div>

        <div className="heroImg">
          <img src={Hero} alt="hero image" />
        </div>
      </div>
      <div class="attribution">
        Challenge by
        <a href="https://www.frontendmentor.io?ref=challenge" target="_blank">
          Frontend Mentor
        </a>
        . Coded by <a href="https://linda-opolo.vercel.app/">Eleanor Opolo</a>.
      </div>
    </div>
  );
}

export default App;
