import React from "react";
import { useNavigate } from "react-router-dom";
import "./Projects.css";

const projects = [
  {
    name: "To-Do List Page",
    description: "Manage your daily tasks easily.",
    route: "/todo"
  },
  {
    name: "Weather App",
    description: "Check live weather information.",
    route: "/weather"
  },{
    name:"Dark Mode Toggle",
    description:"can toggle between light and dark themes.",
    route:"/darktoggle"
  }
];

export default function Projects() {
  const navigate = useNavigate();

  return (
    <div className="projects-container">
      <h2>Projects</h2>

      <div className="projects-list">
        {projects.map((project, idx) => (
          <div
            key={idx}
            className="project-card"
            onClick={() => navigate(project.route)}
          >

            <div>
              <div className="project-title">{project.name}</div>
              <div className="project-desc">{project.description}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
