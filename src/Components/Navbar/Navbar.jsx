// import React, { useContext, useState } from "react";
// import { assets } from "../../assets/assets";

// import "./Navbar.css"
// import { Link } from "react-router-dom";
// import { StoreContext } from "../../context/StoreContext";


// // import app from "../../assets/apple.jpg";
// import fusion from "../../assets/fusion_feast.png"

// const Navbar = ({setShowLogin}) => {

//   const[menu,setMenu] = useState("menu");
//   const{getTotalCartAmount} = useContext(StoreContext);
//   return (
//     <div className="navbar">
     
//      {/* <Link to='/'><img src={assets.logo} alt="Logo" className="logo" /></Link>  */}

//  <Link to="/">
//   <img src={fusion} alt="Logo" className="logo" />
// </Link>
//       <ul className="navbar-menu">
//         <Link to='/' onClick={()=>setMenu("home")} className={menu==="home"?"active":""}>Home</Link>
//         <a  href = "#explore-menu" onClick={()=>setMenu("menu")} className={menu==="menu"?"active":""}>Menu</a>
//         <a  href="#app-download"  onClick={()=>setMenu("mobile-app")} className={menu==="mobile-app"?"active":""}>Mobile App</a>
//         <a  href="#footer"    onClick={()=>setMenu("contact us")} className={menu==="contact us"?"active":""}>Contact Us</a>
//           <a  href="#footer"    onClick={()=>setMenu("about us")} className={menu==="about us"?"active":""}>About Us</a>
//       </ul>

//       {/* Right Side Icons & Button */}
//       <div className="navbar-right">
//         <img src={assets.search_icon} alt="Search"/>
//         <div className="navbar-search-icon">

       
//         <Link to='/cart'> <img src={assets.basket_icon} alt="Basket"/></Link>
//           <div className={getTotalCartAmount()===0? "":"dot"}></div>
//         </div>

//         <button  onClick={()=>setShowLogin(true)}  className="signin-btn">Sign In</button>
//       </div>
//     </div>
//   );
// };

// export default Navbar;

import React, { useContext, useState } from "react";
import { AutoComplete, Input } from "antd";
import { SearchOutlined } from "@ant-design/icons";

import { assets } from "../../assets/assets";
import { food_list } from "../../assets/assets";
import fusion from "../../assets/fusion_feast.png"
import "./Navbar.css"
import { StoreContext } from "../../context/StoreContext";
import { Link, useNavigate } from "react-router-dom";


const Navbar = ({ setShowLogin }) => {
  const [menu, setMenu] = useState("menu");
  const { getTotalCartAmount } = useContext(StoreContext);
  const [options, setOptions] = useState([]);
  const [showSearch, setShowSearch] = useState(false);
  const navigate = useNavigate();


  const handleSearch = (value) => {
    if (!value) {
      setOptions([]);
      return;
    }
    const handleNavigateSearch = (value) => {
  if (!value) return;

  navigate(`/FoodDisplay?search=${encodeURIComponent(value)}`);
  setShowSearch(false);
};


    const filtered = food_list
      .filter(item =>
        item.name.toLowerCase().includes(value.toLowerCase())
      )
      .map(item => ({
        value: item.name
      }));

    setOptions(filtered);
  };

  return (
    <div className="navbar">
     <Link to="/">
  <img src={fusion} alt="Logo" className="logo" />
 </Link>

      <ul className="navbar-menu">
        <Link to="/" onClick={() => setMenu("home")} className={menu === "home" ? "active" : ""}>Home</Link>
        <a href="#explore-menu" onClick={() => setMenu("menu")} className={menu === "menu" ? "active" : ""}>Menu</a>
        <a href="#app-download" onClick={() => setMenu("mobile-app")} className={menu === "mobile-app" ? "active" : ""}>Mobile App</a>
        <a href="#footer" onClick={() => setMenu("contact us")} className={menu === "contact us" ? "active" : ""}>Contact Us</a>          <a  href="#footer"    onClick={()=>setMenu("about us")} className={menu==="about us"?"active":""}>About Us</a>
      </ul>

      {/* Right Side */}
      <div className="navbar-right">
        <div className="navbar-search">
          {!showSearch ? (
            <img
              src={assets.search_icon}
              alt="Search"
              onClick={() => setShowSearch(true)}
              style={{ cursor: "pointer" }}
            />
          ) : (
            <AutoComplete
              options={options}
              onSearch={handleSearch}
              notFoundContent="Food not found"
              style={{ width: 200 }}
            >
              <Input
                autoFocus
                placeholder="Search food..."
                prefix={<SearchOutlined />}
                onBlur={() => setShowSearch(false)}
              />
            </AutoComplete>
          )}
        </div>

        <Link to="/cart">
          <img src={assets.basket_icon} alt="Basket" />
        </Link>
        <div className={getTotalCartAmount() === 0 ? "" : "dot"}></div>

        <button onClick={() => setShowLogin(true)} className="signin-btn">
          Sign In
        </button>
      </div>
    </div>
  );
};

export default Navbar;