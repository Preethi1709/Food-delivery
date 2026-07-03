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

// import React, { useContext, useState } from "react";
// import { AutoComplete, Input } from "antd";
// import { SearchOutlined } from "@ant-design/icons";

// import { assets } from "../../assets/assets";
// import { food_list } from "../../assets/assets";
// import fusion from "../../assets/fusion_feast.png"
// import "./Navbar.css"
// import { StoreContext } from "../../context/StoreContext";
// import { Link, useNavigate } from "react-router-dom";


// const Navbar = ({ setShowLogin }) => {
//   const [menu, setMenu] = useState("menu");
//   const { getTotalCartAmount } = useContext(StoreContext);
//   const [options, setOptions] = useState([]);
//   const [showSearch, setShowSearch] = useState(false);
//   const [searchText, setSearchText] = useState("");

//   const navigate = useNavigate();

//   const handleSelect = (value) => {
//   const selectedFood = food_list.find(item => item.name === value);
  
//   if (selectedFood) {
//     // Navigate to home with search param
//     navigate(`/?search=${encodeURIComponent(selectedFood.name)}`);
    
//     // Optional: scroll to top
//     window.scrollTo({ top: 0, behavior: 'smooth' });
//   }

//   // Close search
//   setShowSearch(false);
//   setSearchText("");
//   setOptions([]);
// };



//   return (
//     <div className="navbar">
//      <Link to="/">
//   <img src={fusion} alt="Logo" className="logo" />
//  </Link>

//       <ul className="navbar-menu">
//         <Link to="/" onClick={() => setMenu("home")} className={menu === "home" ? "active" : ""}>Home</Link>
//         <a href="#explore-menu" onClick={() => setMenu("menu")} className={menu === "menu" ? "active" : ""}>Menu</a>
//         <a href="#app-download" onClick={() => setMenu("mobile-app")} className={menu === "mobile-app" ? "active" : ""}>Mobile App</a>
//         <a href="#footer" onClick={() => setMenu("contact us")} className={menu === "contact us" ? "active" : ""}>Contact Us</a>          <a  href="#footer"    onClick={()=>setMenu("about us")} className={menu==="about us"?"active":""}>About Us</a>
//       </ul>

//       {/* Right Side */}
//       <div className="navbar-right">
//         <div className="navbar-search">
//           {!showSearch ? (
//             <img
//               src={assets.search_icon}
//               alt="Search"
//               onClick={() => setShowSearch(true)}
//               style={{ cursor: "pointer" }}
//             />
//           ) : (
//             <AutoComplete


      
 
//               options={options}
//               onSearch={handleSearch}
//                 onSelect={handleSelect}
//               notFoundContent="Food not found"
//               style={{ width: 200 }}
//             >
//               <Input
//                 autoFocus
//                 placeholder="Search food..."
//                 prefix={<SearchOutlined />}
//                 onBlur={() => setShowSearch(false)}
//               />
//             </AutoComplete>
//           )}
//         </div>

//         <Link to="/cart">
//           <img src={assets.basket_icon} alt="Basket" />
//         </Link>
//         <div className={getTotalCartAmount() === 0 ? "" : "dot"}></div>

//         <button onClick={() => setShowLogin(true)} className="signin-btn">
//           Sign In
//         </button>
//       </div>
//     </div>
//   );
// };

// export default Navbar;


import React, { useContext, useState } from "react";
import { AutoComplete, Input } from "antd";
import { SearchOutlined } from "@ant-design/icons";
import { assets } from "../../assets/assets";
import fusion from "../../assets/fusion_feast.png";
import "./Navbar.css";
import { StoreContext } from "../../context/StoreContext";
import { Link, useNavigate } from "react-router-dom";

const Navbar = ({ setShowLogin }) => {
  const [menu, setMenu] = useState("home");  // Changed to "home" for default
  const { getTotalCartAmount, food_list } = useContext(StoreContext);  // Added food_list here!
  const [options, setOptions] = useState([]);
  const [showSearch, setShowSearch] = useState(false);
  const [searchText, setSearchText] = useState("");

  const navigate = useNavigate();

  // FIXED: Added handleSearch function here
  const handleSearch = (value) => {
    setSearchText(value);

    if (!value.trim()) {
      setOptions([]);
      return;
    }

    const searchValue = value.toLowerCase();

    const filtered = food_list
      .filter(item =>
        item.name?.toLowerCase().includes(searchValue) ||
        item.type?.toLowerCase().includes(searchValue)
      )
      .map(item => ({
        value: item.name,
        label: (
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <img
              src={item.image}
              alt={item.name}
              style={{ width: 35, height: 35, borderRadius: 6, objectFit: "cover" }}
            />
            <span>{item.name}</span>
            {item.type === "veg" ? "🥦" : "🍗"}
          </div>
        )
      }));

    setOptions(filtered);
  };

  const handleSelect = (value) => {
    const selectedFood = food_list.find(item => item.name === value);
    
    if (selectedFood) {
      navigate(`/?search=${encodeURIComponent(selectedFood.name)}`);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }

    setShowSearch(false);
    setSearchText("");
    setOptions([]);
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
        <a href="#footer" onClick={() => setMenu("contact us")} className={menu === "contact us" ? "active" : ""}>Contact Us</a>
<Link
  to="/about"
  onClick={() => setMenu("about")}
  className={menu === "about" ? "active" : ""}
>
  About Us
</Link>


      </ul>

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
              onSearch={handleSearch}  // Now this will work!
              onSelect={handleSelect}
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