import React from "react";
import "./App.css";
import FrontCard from "./component/frontCard";
import BackCard from "./component/backCard";

import VU_Logo from "./assets/VU_Logo.png";
import government_logo from "./assets/government_logo.png";
import student_Image from "./assets/profile.jpg";
import signature from "./assets/signature.svg"

const App = () => {
  return (
    <div className="parent">
      <FrontCard
        vuLogo={VU_Logo}
        govLogo={government_logo}
        studImage={student_Image}
        name="Zobia Masood"
        field={
          <span>
            Bachelor of Business & <br /> Information Technology
          </span>
        }
        id="bc123456780"
        info="STUDENT CARD"
      />
      <BackCard
        instruction={<span>The Student must possess this card <br /> while on the university campus</span>}
        note={<span>It is obligatory to produce this card <br /> on demand</span>}
        validity="Valid Upto : November 2029"
        signature={signature}
        lostNote="Please drop into the nearest post box"
        uni="Virtual University of Pakistan"
        address={<span>Sir Syed Memorial Society Building, 19-Ataturk <br /> Avenue, G-5/1, Islamabad.</span>}
        website="www.vu.edu.pk"
        contact="UAN: +921234567890"
      />

      </div>

      
  );
};

export default App;
