import React from 'react'
import house1 from '../assets/images/house1.jpg'
import house2 from '../assets/images/house2.jpg'
import house3 from '../assets/images/house3.jpg'
import house4 from '../assets/images/house4.jpg'
import house5 from '../assets/images/house5.jpg'
import house6 from '../assets/images/house6.jpg'
import house7 from '../assets/images/house7.jpg'
import house8 from '../assets/images/house8.jpg'

function House() {
  return (
    <>
      <div className="w3-container w3-padding-32" id="projects">
        <h3 className="w3-border-bottom w3-border-light-grey w3-padding-16">
          Projects
        </h3>
      </div>

      <div className="w3-row-padding">
        <div className="w3-col l3 m6 w3-margin-bottom">
          <div className="w3-display-container">
            <div className="w3-display-topleft w3-black w3-padding">Summer House</div>
            <img src={house1} alt="House1" style={{ width: "100%" }} />
          </div>
        </div>

        <div className="w3-col l3 m6 w3-margin-bottom">
          <div className="w3-display-container">
            <div className="w3-display-topleft w3-black w3-padding">Brick House</div>
            <img src={house2} alt="House2" style={{ width: "100%" }} />
          </div>
        </div>

        <div className="w3-col l3 m6 w3-margin-bottom">
          <div className="w3-display-container">
            <div className="w3-display-topleft w3-black w3-padding">Renovated</div>
            <img src={house3} alt="House3" style={{ width: "100%" }} />
          </div>
        </div>

        <div className="w3-col l3 m6 w3-margin-bottom">
          <div className="w3-display-container">
            <div className="w3-display-topleft w3-black w3-padding">Barn House</div>
            <img src={house4} alt="House4" style={{ width: "100%" }} />
          </div>
        </div>
      </div>

      <div className="w3-row-padding">
        <div className="w3-col l3 m6 w3-margin-bottom">
          <div className="w3-display-container">
            <div className="w3-display-topleft w3-black w3-padding">Summer House</div>
            <img src={house5} alt="House5" style={{ width: "99%" }} />
          </div>
        </div>

        <div className="w3-col l3 m6 w3-margin-bottom">
          <div className="w3-display-container">
            <div className="w3-display-topleft w3-black w3-padding">Brick House</div>
            <img src={house6} alt="House6" style={{ width: "99%" }} />
          </div>
        </div>

        <div className="w3-col l3 m6 w3-margin-bottom">
          <div className="w3-display-container">
            <div className="w3-display-topleft w3-black w3-padding">Renovated</div>
            <img src={house7} alt="House7" style={{ width: "99%" }} />
          </div>
        </div>

        <div className="w3-col l3 m6 w3-margin-bottom">
          <div className="w3-display-container">
            <div className="w3-display-topleft w3-black w3-padding">Barn House</div>
            <img src={house8} alt="House8" style={{ width: "99%" }} />
          </div>
        </div>
      </div>
    </>
  )
}

export default House;
