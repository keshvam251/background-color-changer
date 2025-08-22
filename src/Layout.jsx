// we are using the layout for fixing the header abd footer  not onlly header and footer any elemts we want to save
// means the elments which we need in every page we just outlet in between them
// outlet hels to fix the header and footer in it

import Footer from "./Components/Footer/Footer";
import Header from "./Components/Header/Header";
import { Outlet } from "react-router-dom";

function Layout() {
  return (
    <>
      <Header />
      <Outlet />
      <Footer />
    </>
  );
}

export default Layout;
