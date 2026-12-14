import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import ProjectCard from "./ProjectCards";
import Particle from "../../Components/Particle";
import cheezious from "../../Assets/Projects/cheezious.png";
import fasset from "../../Assets/Projects/fasset.png";
import legacy from "../../Assets/Projects/legacy.png";
import tour from "../../Assets/Projects/tour.png";
import tripvlog from "../../Assets/Projects/tripvlog.png";

const projects = [
  {
    imgPath: tripvlog,
    title: "Tripvlog",
    tagline: "Travel · Video stays, bookings, and creator earnings",
    points: [
      "Swipe real videos of places to stay and things to try",
      "Search hotels and experiences, then check availability and book",
      "Creators earn commission when guests book through their videos",
    ],
  },
  {
    imgPath: fasset,
    title: "Fasset",
    tagline: "FinTech · Crypto and real-world assets",
    points: [
      "Buy, trade, stake, and earn from one wealth platform",
      "Multi-currency access built for a global audience",
      "Designed around trust, scale, and financial compliance",
    ],
  },
  {
    imgPath: cheezious,
    title: "Cheezious",
    tagline: "Food · Ordering for a national QSR brand",
    points: [
      "Supports 50+ restaurants across Pakistan",
      "Built to compete with established multinational chains",
      "High-traffic menus, sign-in, and day-to-day operations",
    ],
  },
  {
    imgPath: tour,
    title: "Tour De Amsterdam",
    tagline: "Travel · Guided cycling through the city",
    points: [
      "Routes through canals, tulip fields, and landmarks",
      "Booking that works for every riding level",
      "A discovery-led experience, from the first view to the ride",
    ],
  },
  {
    imgPath: legacy,
    title: "Legacy Suite",
    tagline: "Digital assets · Estate planning and security",
    points: [
      "One workspace for wills, files, and digital estates",
      "Safeguards critical documents and crypto holdings",
      "A legacy score so families can see what is protected",
    ],
  },
];

function Projects() {
  return (
    <Container fluid className='project-section'>
      <Particle />
      <Container>
        <h1 className='project-heading'>
          My Recent <strong className='purple'>Works </strong>
        </h1>
        <p style={{ color: "white" }}>
          Products I've helped ship across fintech, food, travel, and digital
          assets.
        </p>
        <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>
          {projects.map((project) => (
            <Col md={6} xs={12} className='project-card' key={project.title}>
              <ProjectCard {...project} />
            </Col>
          ))}
        </Row>
      </Container>
    </Container>
  );
}

export default Projects;
