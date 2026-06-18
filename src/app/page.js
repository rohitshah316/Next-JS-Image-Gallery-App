import Footer from "@/components/Footer";
import Gallery from "@/components/Gallery";
import HeroSection from "@/components/HeroSection";
import Navbar from "@/components/Navbar";
import StatsSection from "@/components/StatsSection";


export default function Home(){
  return(
    <>
    <Navbar/>
    <HeroSection/>


    <StatsSection/>
    <Gallery/>
    <Footer/>
    </>
  )
}