import { Outlet, useNavigation } from "react-router-dom";
import { Footer } from "./Footer"
import { Header } from "./Header"
import { Loading } from "./Loading";

const AppLayout=()=>{

    const navigation=useNavigation();
    if(navigation.state==="Loading") return <Loading/>
    return(
        <>
        <Header/>
        {/* an Outlet should be used in parent route elements to render their child route elements. */}
        <Outlet/> 
        <Footer/>
        </>
    )
}
export default AppLayout;