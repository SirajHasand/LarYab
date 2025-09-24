import AppNav from "../components/AppNav";
import PageNav from "../components/PageNav";
import Sidebar from "../components/Sidebar";
import Map from "../components/Map";

function AppLayout(){
    return(
         <div className="w-[clac(100vw-5rem)] m-5 text-white flex">
        <Sidebar/>
        <Map/>
          </div> 
    );
}
export default AppLayout;