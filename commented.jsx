// =====================================================================
// ALL THE CODE FROM THE "react-learn" PROJECT, IN ONE FILE (COMMENTED)
// Rebuild order: 1) vite.config.js  2) index.css  3) main.jsx
//                4) Display.jsx     5) SetProducts.jsx  6) Categorie.jsx
//                7) App.jsx         (Title.jsx was empty / unfinished)
// =====================================================================


// =====================================================================
// FILE: vite.config.js   (project root)
// =====================================================================
// import react from '@vitejs/plugin-react'
// import { defineConfig } from 'vite'
// import tailwindcss from '@tailwindcss/vite'
//
// // https://vite.dev/config/
// export default defineConfig({
//   plugins: [react(),
//     tailwindcss()
//   ],
// })


// =====================================================================
// FILE: src/index.css
// =====================================================================
// @import 'tailwindcss';


// =====================================================================
// FILE: index.html   (project root)
// =====================================================================
// <!doctype html>
// <html lang="en">
//   <head>
//     <meta charset="UTF-8" />
//     <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
//     <meta name="viewport" content="width=device-width, initial-scale=1.0" />
//     <title>react-learn</title>
//   </head>
//   <body>
//     <div id="root"></div>
//     <script type="module" src="/src/main.jsx"></script>
//   </body>
// </html>


// =====================================================================
// FILE: src/main.jsx
// =====================================================================
// import { createRoot } from 'react-dom/client'
// import App from './App.jsx'
// import './index.css'
//
// createRoot(document.getElementById('root')).render(
// <App />
//
// )


// =====================================================================
// FILE: src/Display.jsx
// =====================================================================
// function Display(props) {
//   return (
//     <div className="bg-gray-500 text-amber-100 border-dotted border-2 border-sky-500 p-5 m-5 rounded-lg flex justify-between">
//       <div>
//         <span className="font-bold">
//           {props.name} : {props.prix}$
//         </span>
//       </div>
//       <div>
//         <button className="bg-blue-500 hover:bg-blue-400 text-white font-bold py-2 px-4 border-b-4 border-blue-700 hover:border-blue-500 rounded">
//           Buy
//         </button>
//       </div>
//     </div>
//   );
// }
// export default Display;


// =====================================================================
// FILE: src/SetProducts.jsx
// =====================================================================
// import Display from "./Display";
//
// function Setproducts(props) {
//   const items = props.items.map((item) => (
//     <Display key={item.name} name={item.name} prix={item.prix} />
//   ));
//
//   return items;
// }
//
// export default Setproducts;


// =====================================================================
// FILE: src/Categorie.jsx
// =====================================================================
// function Categorie(props) {
//   return (
//     <div className="bg-gray-300 rounded-xl drop-shadow-fuchsia-950 mb-5 mt-10 mx-5 p-4  text-center  border-2 border-black">
//       {props.Categorie}
//     </div>
//   );
// }
//
// export default Categorie;


// =====================================================================
// FILE: src/App.jsx
// =====================================================================
// import Setproducts from "./SetProducts";
// import Categorie from "./Categorie";
// function App() {
//   const products = [
//     { name: "iphone 13", prix: 500 },
//     { name: "iphone 15", prix: 800 },
//     { name: "iphone 16", prix: 1500 },
//     { name: "iphone 17", prix: 2000 },
//   ];
//
//
//
//   return (
//     <>
//       <Categorie Categorie={"Google"} />
//       <Setproducts items={products} />
//       <Categorie Categorie={"Apple"} />
//       <Setproducts items={products} />
//     </>
//   );
// }
// export default App;


// =====================================================================
// FILE: src/Title.jsx   (this one was empty / not finished)
// =====================================================================
// import React, {Component} from 'react';
// function Title (){
//
// }
// export default Title;
