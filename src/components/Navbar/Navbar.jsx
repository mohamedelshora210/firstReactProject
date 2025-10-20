import React from 'react'
import style from './Navbar.module.css'
import { Link, NavLink } from 'react-router-dom'
export default function Navbar() {
  return (
    <>
<nav className={`navbar navbar-expand-lg py-3 fixed-top ${style.background}`}>
  <div className="container">
    <Link className="navbar-brand fs-2 fw-bold text-uppercase text-white" to={'/'}>Start Framework</Link>
    <button className={`navbar-toggler ${style.navbarToggler}`} type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <i className='fas fa-bars outline-0'></i>
    </button>
    <div className="collapse navbar-collapse" id="navbarSupportedContent">
      <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
        <li className="nav-item">
          <NavLink className="nav-link text-uppercase text-white fw-bold me-3 " to={'about'}>About</NavLink>
        </li>
        <li className="nav-item">
          <NavLink className="nav-link text-uppercase text-white fw-bold me-3" to={'portfolio'}>portfolio</NavLink>
        </li>
        <li className="nav-item">
          <NavLink className="nav-link text-uppercase text-white fw-bold me-3" to={'contact'}>contact</NavLink>
        </li>
      </ul>
    </div>
  </div>
</nav>

    </>
  )
}
