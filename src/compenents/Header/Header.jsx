import "./Header.css";

import React from "react";

function Header() {
  return (
    <div className="container">
      <ul className="nav-list">
        <li>
          <a href="#">Homepage</a>
        </li>
        <li>
          <a href="#">Gallery</a>
        </li>
        <li>
          <a href="#">Content</a>
        </li>
        <li>
          <a href="#">About</a>
        </li>
      </ul>

    </div>

    
  );
}

export default Header;
