import React from 'react'
import "../styles/components/logo.css"
const Logo = () => {
  return (
    <div className="logo-container" >
       <div className='logo'> <img src="./vite.svg" alt="reactLogo" /></div>
       <div className='title'> <h2>React World</h2> </div>
    </div>
  )
}

export default Logo