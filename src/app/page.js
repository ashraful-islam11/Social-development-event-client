import Banner from "@/components/home/Banner";
import ImpactStories from "@/components/home/ImpactStories";
import PlatformFeatures from "@/components/home/PlatformFeature";
import SubscriptionSection from "@/components/home/Subscription";
import FooterSection from "@/components/shared/Footer";


export default function Home() {
  return (
     <div className="h-30"> 
         <Banner />
         <PlatformFeatures />

         <ImpactStories />
         <SubscriptionSection />
     
      
      <FooterSection />
        
     </div>
  );
}
