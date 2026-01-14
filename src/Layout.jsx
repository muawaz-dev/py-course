import { Outlet } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer"
import ScrollToTop from "./components/ScrollToTop";
export function Layout({paid,setPaid,loggedIn,setLoggedIn}){
    return(
    <>
    <ScrollToTop/>
    <Navbar paid={paid} setPaid={setPaid} loggedIn={loggedIn} setLoggedIn={setLoggedIn}/>
    <Outlet/>
    <Footer/>
    </>
    )
}