
import PropTypes from 'prop-types'
import { Link } from 'react-router-dom'

function Navbar(props) {
  
  const mystyle ={
    color:'red'
  }
  //setMode(props.mode)
  
  return (
    <div>
        <nav className={`navbar navbar-expand-lg navbar-${props.mode} bg-${props.mode}`}>
      <Link className="navbar-brand" to="/">{props.title}</Link>
      <button className="navbar-toggler" type="button" data-toggle="collapse" data-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
        <span className="navbar-toggler-icon"></span>
      </button>

      <div className="collapse navbar-collapse" id="navbarSupportedContent">
        <ul className="navbar-nav mr-auto">
          <li className="nav-item ">
            <Link className="nav-link" to="/">Home</Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link" to="/About">About</Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link " to="/"></Link>
          </li>
        </ul>
        <div className="form-check form-switch">
          <input className="form-check-input"  type="checkbox" id="flexSwitchCheckDefault" onClick={props.togglemode}/>
          <label className={`form-check-label text-${props.mode==='light'?'dark':'light'}`} htmlFor="flexSwitchCheckDefault" style={mystyle}>Dark Theme</label>
        </div>
      </div>
        </nav>
    </div>
  )
}

Navbar.propTypes={
  title:PropTypes.string.isRequired,
}
Navbar.defaultProps = {
  title: 'Nilanjan',
}

export default Navbar;