import OpenAccount from "../OpenAccount";
import Awards from "./Awards";
import Education from "./Education";
import Hero from "./Hero";
import Pricings from "./Pricings";
import Stats from "./Stats";

export default function HomePage(){
    return(
        <>
        <Hero/>
        <Awards/>   
        <Stats/>
        <Pricings/>
        <Education/>
        <OpenAccount/>
       </>
    )
}