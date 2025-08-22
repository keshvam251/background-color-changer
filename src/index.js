import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import Layout from './Layout'

import reportWebVitals from './reportWebVitals';
import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from 'react-router-dom';
import Home from './Components/Home/Home';
import About from './Components/About/About';
import Contact from './Components/Contact/Contact';
import User from './User/User';
import Github from './Components/Github/Github';


const root = ReactDOM.createRoot(document.getElementById('root'));
// const router = createBrowserRouter([
  // {
  //   path: '/',
  //   element:<Layout/>,
  //   children :[{
  //     path:"",
  //     element:<Home/>

  //   },
  //   {
  //     path:"about",
  //     element:<About/>
  //   },
  //   {
  //     path:"contact",
  //     element:<Contact/>
  //   },
  //   {
  //     path:"user/:userid",
  //     element:<User/>
  //   }
  //   ]
  // }
// ])
const router = createBrowserRouter(createRoutesFromElements(
    <Route path='/' element={<Layout/>}>
      <Route path='' element={<Home/>}/>
      <Route path='about' element={<About/>}/>
      <Route path='contact' element={<Contact/>}/>
      <Route path="user/:userid" element={<User />} />
      <Route path='github' element={<Github/>}/>


    </Route>
    

))
root.render(
  <React.StrictMode>
    <RouterProvider router={router}/>
  </React.StrictMode>
);
 
reportWebVitals();
