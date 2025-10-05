import React from "react";
import Card from "./Card.js";
import "./Services.css";
import birthday from "./birthday.jpg";
import Wedding from "./Wedding.jpg"; 
import Graduate from "./Graduate.jpg";
import babyshower from "./babyshower.jpg";
import bridalshower from "./bridalshower.jpg";


const Services = () => {
  return (
    <div>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center",marginTop:"50px" }}>
      <Card
        image={birthday}
        title="Birthday Parties"
        description="We organize fun and memorable birthday events tailored to your needs."
      />
      <Card
        image={Wedding}
        title="Weddings"
        description="Elegant and well-planned wedding ceremonies that you’ll never forget."
      />
      <Card
        image={Graduate}
        title="Graduation ceremonies"
        description="Celebrate achievements with elegance — let us make your graduation unforgettable."
      />
    </div>
    <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center",marginTop:"50px" }}>
      <Card
        image={babyshower}
        title="Baby Showers"
        description="Celebrating tiny kicks and big dreams — we make baby showers magical."
      />
      <Card
        image={bridalshower}
        title="Bridal showers"
        description="Because every bride deserves a day as beautiful as her love story."
      />
      <Card
        image={Graduate}
        title="Graduation ceremonies"
        description="Celebrate achievements with elegance — let us make your graduation unforgettable."
      />
    </div>
    
    </div>
    
  );
};

export default Services;

