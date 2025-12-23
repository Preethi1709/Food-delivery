// import React from 'react'
// import "./Header.css"

// const Header = () => {
//   return (
//     <div className='header'>
//         <div className='header-contents'>
//             <h2>
//                 Order your favourite food here
//             </h2>
//             <p>choose from a diverse menu featuring a delectable arry of dishes 
//                 crafted with the finest ingredients satisify your cravings  and elevate your
//                  dining experience, one delicious meal at a time.
//             </p>
//             <button>
//                 view Menu
//             </button>
//         </div>
      
//     </div>
//   )
// }

// export default Header

// import React from "react";
// import "./Header.css";

// const Header = ({ setMenu }) => {
//   return (
//     <div className="header-wrapper">
//       <div className="header">
//         <div className="header-contents">
//           <h2>Order your favourite food here</h2>
//           <p>
//             Choose from a diverse menu featuring a delectable array of dishes
//             crafted with the finest ingredients to satisfy your cravings and
//             elevate your dining experience, one delicious meal at a time.
//           </p>
//           {/* <button>View Menu</button> */}
//         <button
//             onClick={() => {
//               setMenu("menu"); // ✅ now defined
//               document.getElementById("explore-menu")?.scrollIntoView({ behavior: "smooth" });
//             }}
//           >
//             View Menu
//           </button>

//         </div>
//       </div>
//     </div>
//   );
// };

// export default Header;
import React from "react";
import "./Header.css";
import { useNavigate } from 'react-router-dom'

const Header = ({ menu, setMenu }) => {
      const navigate = useNavigate();
    //   const [menu, setMenu] = useState("");
  return (
    <div className="header-wrapper">
      <div className="header">
        <div className="header-contents">
          <h2>Dine into your favourite flavours</h2>
          <p>
            Choose from a thoughtfully curated menu featuring a delectable range of dishes, crafted with the finest ingredients to delight your palate and make every visit 
            a memorable dining experience.
          </p>
             {/* <button
      onClick={() => {
        setMenu && setMenu("menu");
        navigate("/FoodDisplay");
      }}
    >
      View Menu
    </button> */}

            
          
          {/* <button onClick={() => navigate("/Menu")}>
            View Menu
          </button> */}
          {/* <button
  className={menu === "menu" ? "active" : ""}
  onClick={() => {
    setMenu && setMenu("menu");
    navigate("/FoodDisplay");
  }} */}

  {/* View Menu
</button> */}


        </div>
      </div>
    </div>
  );
};

export default Header;





   {/* <button
            onClick={() => {
              setMenu("menu"); // update menu state in parent
              document
                .getElementById("explore-menu")
                ?.scrollIntoView({ behavior: "smooth" }); // smooth scroll
            }}
          >
            View Menu */}
          {/* </button> */}
          {/* <button onClick={() => alert("clicked!")}>View Menu</button> */}

