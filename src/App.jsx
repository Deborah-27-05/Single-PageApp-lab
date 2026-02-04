import { useState } from "react";
import Header from "./Components/Header";
import ProjectForm from "./Components/ProjectForm";
import ProjectList from "./Components/ProjectList";

function App() {
  // Centralized state (this is intentional, not accidental)
  const [projects, setProjects] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  const addProject = (newProject) => {
    setProjects([...projects, newProject]);
  };

  const filteredProjects = projects.filter((project) =>
    project.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="app">
      <Header searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
      <main>
        <ProjectForm addProject={addProject} />
        <ProjectList projects={filteredProjects} />
      </main>
    </div>
  );
}

export default App;
