
import HeroSection from "../components/HeroSection"
import FeatureCard from "../components/FeatureCard"
import Footer from "../components/Footer"
import { FaTruck, FaMapMarkerAlt, FaWallet } from "react-icons/fa"

const Home = () => {
  return (
    <main className="bg-[#F4F5F7] min-h-screen">

      <HeroSection />
      
      <section className="py-16 px-6 md:px-20 grid md:grid-cols-3 gap-6">
        <FeatureCard 
          icon={<FaTruck />} 
          title="Instant Dispatch" 
          description="Request and assign deliveries in real-time with one click." 
        />
        <FeatureCard 
          icon={<FaMapMarkerAlt />} 
          title="Live Tracking" 
          description="Track riders and packages live across any city." 
        />
        <FeatureCard 
          icon={<FaWallet />} 
          title="Smart Wallet" 
          description="Escrow Secured Payments." 
        />
      </section>

      <Footer />
    </main>
  )
}

export default Home
