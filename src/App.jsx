import react from "react";
import {useState} from "react"

import Header from "./components/Header"
import TabItem from "./components/TabItem"
import ProjectItem from "./components/ProjectItem"

import "./App.css"

const tabsList = [
  {tabId: "ALL", displayText: "All"},
  {tabId: "STATIC", displayText: "Static"},
  {tabId: "DYNAMIC", displayText: "Dynamic"},
  {tabId: "RESPONSIVE", displayText: "Responsive"}
]

const projectsList = [
  {
    id: 1,
    name: "Food Munch",
    category: "STATIC",
    imageUrl: "https://via.placeholder.com/300",
    description: "A restaurant website."
  },
  {
    id: 2,
    name: "Todo Application",
    category: "DYNAMIC",
    imageUrl: "https://via.placeholder.com/300",
    description: "Manage daily tasks."
  },
  {
    id: 3,
    name: "Tourism Website",
    category: "RESPONSIVE",
    imageUrl: "https://via.placeholder.com/300",
    description: "Explore different destinations."
  },
  {
    id: 4,
    name: "E-Commerce Website",
    category: "DYNAMIC",
    imageUrl: "https://via.placeholder.com/300",
    description: "Browse and explore products."
  },
  {
    id: 5,
    name: "Portfolio Website",
    category: "STATIC",
    imageUrl: "https://via.placeholder.com/300",
    description: "Personal portfolio website."
  },
  {
    id: 6,
    name: "Travel Planner",
    category: "RESPONSIVE",
    imageUrl: "https://via.placeholder.com/300",
    description: "Plan your next trip."
  }
]

const App = () => {
  const [activeTab, setActiveTab] = useState("ALL")

  const onSelectTab = tabId => {
    setActiveTab(tabId)
  }

  const filteredProjects = activeTab === "ALL"
    ? projectsList
    : projectsList.filter(
        eachProject => eachProject.category === activeTab
      )

  return (
    <div className="app-container">
      <Header />

      <ul className="tabs-list">
        {tabsList.map(eachTab => (
          <TabItem
            key={eachTab.tabId}
            tabDetails={eachTab}
            isActive={activeTab === eachTab.tabId}
            onSelectTab={onSelectTab}
          />
        ))}
      </ul>

      <ul className="projects-list">
        {filteredProjects.map(eachProject => (
          <ProjectItem
            key={eachProject.id}
            projectDetails={eachProject}
          />
        ))}
      </ul>
    </div>
  )
}

export default App