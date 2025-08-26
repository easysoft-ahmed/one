import { useState } from "react"
import './App.css'
import User from "./assets/icons/user.svg?react";

function App() {
  const [expanded, setExpanded] = useState(true)
  return (
    <div className="flex flex-wrap items-start">
      <aside className={`bg-white h-screen border transition-{width} duration-300 ease-in-out absolute md:relative ${expanded ? "w-2xs" : "w-0"}`}>
        <div className={`h-full ${expanded ? "" : "hidden"}`}>
          <header>
            EasySoft
          </header>
          <nav>
            <ul>
              <li>الاكواد</li>
            </ul>
          </nav>
        </div>
      </aside>
      {expanded && <div onClick={() => setExpanded(!expanded)} className="md:hidden h-screen w-screen bg-gray-600"></div>}
      <button className="" onClick={() => setExpanded(!expanded)}>{expanded ? "Open" : "Close"}</button>
    </div>
  )
}



export default App