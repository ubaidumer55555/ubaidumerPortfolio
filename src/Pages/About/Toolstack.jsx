import React from "react";
import { Col, Row } from "react-bootstrap";
import {
  SiPostman,
  SiVercel,
  SiClaudecode,
  SiGithub,
  SiGooglechrome,
  SiLinux,
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";
import { FaSlack, FaApple } from "react-icons/fa";
import TechIconCard from "../../Components/TechIconCard";

function GrokBuildIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path
        fillRule="evenodd"
        d="M12 1.2 14.35 8.1 21.8 12 14.35 15.9 12 22.8 9.65 15.9 2.2 12 9.65 8.1 12 1.2Zm0 6.15L10.55 10.7 7.35 12l3.2 1.3L12 16.65l1.45-3.35 3.2-1.3-3.2-1.3L12 7.35Z"
      />
    </svg>
  );
}

const tools = [
  { name: "macOS", icon: FaApple },
  { name: "Linux", icon: SiLinux },
  { name: "VS Code", icon: VscVscode },
  { name: "Claude Code", icon: SiClaudecode },
  { name: "Grok Build", icon: GrokBuildIcon },
  { name: "GitHub", icon: SiGithub },
  { name: "Chrome", icon: SiGooglechrome },
  { name: "Postman", icon: SiPostman },
  { name: "Slack", icon: FaSlack },
  { name: "Vercel", icon: SiVercel },
];

function Toolstack() {
  return (
    <Row style={{ justifyContent: "center", paddingBottom: "50px" }}>
      {tools.map((tool) => (
        <Col xs={4} md={2} className='tech-icons' key={tool.name}>
          <TechIconCard icon={tool.icon} name={tool.name} />
        </Col>
      ))}
    </Row>
  );
}

export default Toolstack;
