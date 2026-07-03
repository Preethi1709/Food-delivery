// import React, { useContext } from 'react'
// import "./FoodDisplay.css"
// import { StoreContext } from '../../context/StoreContext'
// import FoodItem from '../FoodItem/FoodItem'

// const FoodDisplay = ({category}) => {
//     const {food_list} = useContext(StoreContext)
//   return (
//     <div className='food-display' id='food-dispaly'>
//         <h2> Top dishes for you </h2>
//         <div className='food-dispaly-list'>
//           {food_list.map((item,index) => {
//             if (category==="All" || category===item.category){

            
//             return <FoodItem key={index} id={item._id} name={item.name} description={item.description} price={item.price} image={item.image}/>
//             }

//           })}
//         </div>
      
//     </div>
//   )
// }

// export default FoodDisplay
// import React, { useContext } from 'react'
// import { useLocation } from "react-router-dom";
// import "./FoodDisplay.css"
// import { StoreContext } from '../../context/StoreContext'
// import FoodItem from '../FoodItem/FoodItem'

// const FoodDisplay = ({ category }) => {
//   const { food_list } = useContext(StoreContext);
//   const location = useLocation();

//   // Get search term from URL: ?search=pizza
//   const searchParams = new URLSearchParams(location.search);
//   const searchTerm = searchParams.get("search")?.toLowerCase().trim() || "";

//   // Filter by BOTH category AND search term
//   const filteredFoods = food_list.filter(item => {
//     const matchesCategory = category === "All" || category === item.category;
    
//     const matchesSearch = !searchTerm || 
//       item.name.toLowerCase().includes(searchTerm) ||
//       (item.description && item.description.toLowerCase().includes(searchTerm)) ||
//       (item.type && item.type.toLowerCase().includes(searchTerm));

//     return matchesCategory && matchesSearch;
//   });

//   return (
//     <div className="food-display" id="food-display">
//       <h2>
//         {searchTerm 
//           ? `Search results for "${searchParams.get("search")}"` 
//           : "Top dishes for you"}
//       </h2>
      
//       <div className="food-display-list">
//         {filteredFoods.length === 0 ? (
//           <div className="no-results">
//             <p>No food items found.</p>
//             {searchTerm && <p>Try searching for something else!</p>}
//           </div>
//         ) : (
//           filteredFoods.map((item) => (
//             <FoodItem
//               key={item._id}
//               id={item._id}
//               name={item.name}
//               description={item.description}
//               price={item.price}
//               image={item.image}
//             />
//           ))
//         )}
//       </div>
//     </div>
//   );
// };
// export default FoodDisplay


// import React, { useContext } from 'react';
// import "./FoodDisplay.css";
// import { StoreContext } from '../../context/StoreContext';
// import FoodItem from '../FoodItem/FoodItem';

// const FoodDisplay = ({ category }) => {
//   const { food_list } = useContext(StoreContext);

//   const filteredList = food_list.filter(item => 
//     category === "All" || category === item.category
//   );

//   return (
//     <div className="food-display" id="food-display">
//       <h2>Top dishes for you</h2>
//       <div className="food-display-list">
//         {filteredList.map((item) => (
//           <FoodItem
//             key={item._id}
//             id={item._id}
//             name={item.name}
//             description={item.description}
//             price={item.price}
//             image={item.image}
//           />
//         ))}
//       </div>
//     </div>
//   );
// };

// export default FoodDisplay;

// import React, { useContext } from 'react';
// import "./FoodDisplay.css";
// import { StoreContext } from '../../context/StoreContext';
// import FoodItem from '../FoodItem/FoodItem';

// const FoodDisplay = ({ category }) => {
//   const { food_list } = useContext(StoreContext);

//   // Filter correctly by category
//   const filteredList = food_list.filter(item => 
//     category === "All" || category === item.category
//   );

//   return (
//     <div className="food-display" id="food-display">
//       <h2>Top dishes for you</h2>

//       <div className="food-display-list">  {/* ← This must be exactly "food-display-list" */}
//         {filteredList.length === 0 ? (
//           <p style={{
//             gridColumn: "1 / -1",
//             textAlign: "center",
//             fontSize: "20px",
//             color: "#999",
//             padding: "60px 20px"
//           }}>
//             No dishes found in this category.
//           </p>
//         ) : (
//           filteredList.map((item) => (
//             <FoodItem
//               key={item._id}              // ← Better than index
//               id={item._id}
//               name={item.name}
//               description={item.description}
//               price={item.price}
//               image={item.image}
//             />
//           ))
//         )}
//       </div>
//     </div>
//   );
// };

// export default FoodDisplay;



import React, { useContext } from 'react';
import "./FoodDisplay.css";
import { StoreContext } from '../../context/StoreContext';
import FoodItem from '../FoodItem/FoodItem';
import { useLocation } from "react-router-dom";  // ← This is needed for search!

const FoodDisplay = ({ category }) => {
  const { food_list } = useContext(StoreContext);
  const location = useLocation();  // ← Get URL params

  // Get search term from URL like ?search=pizza
  const searchParams = new URLSearchParams(location.search);
  const searchTerm = searchParams.get("search")?.toLowerCase() || "";

  // Filter by category AND search term
  const filteredList = food_list.filter(item => {
    const matchesCategory = category === "All" || category === item.category;
    
    const matchesSearch = !searchTerm || 
      item.name.toLowerCase().includes(searchTerm) ||
      item.description?.toLowerCase().includes(searchTerm);

    return matchesCategory && matchesSearch;
  });

  return (
    <div className="food-display" id="food-display">
      <h2>
        {searchTerm 
          ? `Search results for "${searchParams.get("search")}"` 
          : "Top dishes for you"}
      </h2>

      <div className="food-display-list">
        {filteredList.length === 0 ? (
          <p style={{
            gridColumn: "1 / -1",
            textAlign: "center",
            fontSize: "20px",
            color: "#999",
            padding: "80px 20px"
          }}>
            {searchTerm 
              ? "No items found for your search. Try something else!" 
              : "No dishes in this category."}
          </p>
        ) : (
          filteredList.map((item) => (
            <FoodItem
              key={item._id}
              id={item._id}
              name={item.name}
              description={item.description}
              price={item.price}
              image={item.image}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default FoodDisplay;