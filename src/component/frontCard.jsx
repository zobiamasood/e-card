import React from "react";
import "../App.css";

function FrontCard({ vuLogo, govLogo, studImage, name, field, id, info }) {
  return (
    <div className="front-card">
      <div className="top-logos">
        <img src={vuLogo} alt="VU LOGO" className="vu-logo" />
        <img src={govLogo} alt="GOV LOGO" className="gov-logo" />
      </div>
      <div className="stud-image-container">
        <img src={studImage} alt="Student Image" className="stud-image" />
      </div>
      <h2 className="stud-name">{name}</h2>
      <hr className="seperator" />
      <p className="field">{field}</p>
      <p className="stud-id">{id}</p>
      <p className="info">{info}</p>
    </div>
  );
}

export default FrontCard;