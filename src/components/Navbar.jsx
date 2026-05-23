import "../styles/components/navbar.css"

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo"><h2 >My Portofolio</h2></div>
      <div className="nav-links">
        <li><a href="#">Home</a></li>
        <li><a href="#">About</a></li>
        <li><a href="#">Projects</a></li>
        <li><a href="#">Contact</a></li>
        </div>
    </nav>
  );
}

