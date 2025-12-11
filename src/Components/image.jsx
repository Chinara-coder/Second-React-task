import React from 'react'
import map from '../assets/images/map.jpg'

function Image() {
  return (
    <div className="w3-container">
      <img src={map} className="map" style={{ width: "100%" }} />
    </div>
  )
}

export default Image;
