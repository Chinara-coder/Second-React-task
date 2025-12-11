import React from 'react'
import Team1 from '../assets/images/team1.jpg'
import Team2 from '../assets/images/team2.jpg'
import Team3 from '../assets/images/team3.jpg'
import Team4 from '../assets/images/team4.jpg'

function About() {
  return (
    <>
      <div className="w3-container w3-padding-32" id="about">
        <h3 className="w3-border-bottom w3-border-light-grey w3-padding-16">
          About
        </h3>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
          tempor incididunt ut labore et dolore magna aliqua...
        </p>
      </div>

      <div className="w3-row-padding w3-grayscale">
        <div className="w3-col l3 m6 w3-margin-bottom">
          <img src={Team1} alt="Team1" style={{ width: "100%" }} />
          <h3>John Doe</h3>
          <p className="w3-opacity">CEO &amp; Founder</p>
          <p>
            Phasellus eget enim eu lectus faucibus vestibulum. Suspendisse sodales
            pellentesque elementum.
          </p>
          <button className="w3-button w3-light-grey w3-block">Contact</button>
        </div>

        <div className="w3-col l3 m6 w3-margin-bottom">
          <img src={Team2} alt="Team2" style={{ width: "100%" }} />
          <h3>Jane Doe</h3>
          <p className="w3-opacity">Architect</p>
          <p>
            Phasellus eget enim eu lectus faucibus vestibulum. Suspendisse sodales
            pellentesque elementum.
          </p>
          <button className="w3-button w3-light-grey w3-block">Contact</button>
        </div>

        <div className="w3-col l3 m6 w3-margin-bottom">
          <img src={Team3} alt="Team3" style={{ width: "100%" }} />
          <h3>Mike Ross</h3>
          <p className="w3-opacity">Architect</p>
          <p>
            Phasellus eget enim eu lectus faucibus vestibulum. Suspendisse sodales
            pellentesque elementum.
          </p>
          <button className="w3-button w3-light-grey w3-block">Contact</button>
        </div>

        <div className="w3-col l3 m6 w3-margin-bottom">
          <img src={Team4} alt="Team4" style={{ width: "100%" }} />
          <h3>Dan Star</h3>
          <p className="w3-opacity">Architect</p>
          <p>
            Phasellus eget enim eu lectus faucibus vestibulum. Suspendisse sodales
            pellentesque elementum.
          </p>
          <button className="w3-button w3-light-grey w3-block">Contact</button>
        </div>
      </div>
    </>
  )
}

export default About;
