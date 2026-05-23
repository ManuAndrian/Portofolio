import React from 'react'
import { NavLink} from 'react-router-dom'
import './NavigationStyle.css'
const Navigation = () => {

  return (
    <div>
        <ul>
            <NavLink to="/"  
            className={(nav) => (nav.isActive ? "nav-active" : "")}> <li>Acceuil</li></NavLink >
              <NavLink to="/about"
               className={(nav) => (nav.isActive ? "nav-active" : "")}
            > <li>About</li></NavLink >
        </ul>
    </div>
  )
}

export default Navigation