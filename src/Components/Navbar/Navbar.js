import './Navbar.css'
import {fire, group,vector} from '../../icon/index'
function Navbar() {
    return (
        <div className="navbar">
            <div className="contain">
                <nav className="navbar navbar-expand-lg ">
  <div className="container-fluid ">
    <img src={group} alt="" className="kick fixed-top">

            </img>
    
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarScroll" aria-controls="navbarScroll" aria-expanded="false" aria-label="Toggle navigation">
      <span >
        <img src={vector} alt="" />
      </span>
    </button>
    <div className="collapse navbar-collapse" id="navbarScroll">
      <ul className="navbar-nav me-auto my-2 my-lg-0 navbar-nav-scroll" style={{ '--bs-scroll-height': '100px' }}>
          <li> <div className=" d-flex justify-content-start align-items-center">
                      <a className="nav-link " href="/">New Drops </a>
                         <img src={fire} alt=""  className = "ndfire"/>
                                </div>
            </li>
       
        <li className="nav-item dropdown">
          <a className="nav-link dropdown-toggle" href="/" role="button" data-bs-toggle="dropdown" aria-expanded="false">
            Men
          </a>
          <ul className="dropdown-menu">
            <li><a className="dropdown-item" href="/">Action</a></li>
            <li><a className="dropdown-item" href="/">Another action</a></li>
            <li><hr className="dropdown-divider"/></li>
            <li><a className="dropdown-item" href="/">Something else here</a></li>
          </ul>
        </li>
       
        <li className="nav-item dropdown">
          <a className="nav-link dropdown-toggle" href="/" role="button" data-bs-toggle="dropdown" aria-expanded="false">
            Women
          </a>
          <ul className="dropdown-menu">
            <li><a className="dropdown-item" href="/">Action</a></li>
            <li><a className="dropdown-item" href="/">Another action</a></li>
            <li><hr className="dropdown-divider"/></li>
            <li><a className="dropdown-item" href="/">Something else here</a></li>
          </ul>
        </li>
        <li className="nav-item">
          {/* <a className="nav-link disabled" aria-disabled="true">Link</a> */}
        </li>
      </ul>

            
</div>

      <div className="d-flex justify-content-space-between align-items-center" id='nav-part' >
       <i className="fa-solid fa-magnifying-glass d-none d-md-inline"></i>
       <i className="fa-solid fa-user" id="icon"></i>
       <span className="circle">  <p>0</p></span>
      </div>
    
  </div>
</nav>
                
                </div>  
        </div>
    
    
    )}

export default Navbar;