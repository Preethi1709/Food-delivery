import React from 'react'
import "./Footer.css"
import { assets } from "../../assets/assets";
import fusion from "../../assets/fusion_feast.png"
import { NavLink } from "react-router-dom";


const Footer = () => {
    // const navigate = useNavigate();
  return (
    <div className='footer' id='footer'>
        <div className='footer-content'>
            <div className='footer-content-left'>
                <div className="footer-logo">
                <img src={fusion} alt="" />
                </div>
                <p>Fusion Feast is a refined culinary destination where global flavors come together in perfect harmony. Rooted in quality and creativity, we craft thoughtfully curated dishes that celebrate
                     innovation, balance, and timeless taste.</p>

                <div className='footer-social-icons'>
                    <img src={assets.facebook_icon} alt="" />
                    <img src={assets.twitter_icon} alt="" />
                    <img src={assets.linkedin_icon}  alt="" />

                </div>

            </div>
            <div className='footer-content-center'>
                <h2>COMPANY</h2>
                <ul>
                    {/* <li className={menu === "home" ? "active" : ""}>
  <Link to="/" onClick={() => setMenu("home")}>
    Home
  </Link>
</li> */}
    {/* <li
              style={{ cursor: "pointer" }}
              onClick={() => navigate("/home")}
            >
              Home
            </li> */}

{/* 
<li
  className={menu === "home" ? "active" : ""}
  style={{ cursor: "pointer" }}
  onClick={() => {
    setMenu("home");
    navigate("/");
  }}
>
  Home
</li> */}


<li>
  Home
</li>





                    <li>About us</li>
                    {/* <li>Delivery</li> */}
                    <li>Privacy policy</li>
                </ul>

            </div>
            <div className='footer-content-right'>
                <h2>
                    GET IN TOUCH
                </h2>
                <ul>
                    <li>+91 9785585963</li>
                    <li>contact@fusion_feast.com</li>
                </ul>

            </div>

        </div>

      <hr/>
      <p className='footer-copyright'>
        © 2025 Fusion_feast.com – All rights reserved.
      </p>
    </div>
  )
}

export default Footer
