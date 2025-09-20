import { useState } from 'react'
import Sidebar from './components/Sidebar'
import './App.css'

function App() {
  const [currentPage, setCurrentPage] = useState('home')
  
  const pageContent = {
    home: "Welcome to our futuristic platform. Navigate through the sidebar to explore different sections of our cosmic website.",
    about: "We are pioneers in design innovation, creating immersive digital experiences that transcend conventional boundaries.",
    contact: "Reach us through interstellar communication channels or simply drop by our headquarters in the digital realm."
  }
  
  const handleNavigation = (page) => {
    setCurrentPage(page);
  }

  return (
    <div className="app-container">
      <Sidebar onNavigate={handleNavigation} />
      <div className="main-content">
        <h1>Welcome to My Website</h1>
        <p>{pageContent[currentPage]}</p>
      </div>
    </div>
  )
}

export default App
