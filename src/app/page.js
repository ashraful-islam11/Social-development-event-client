import Banner from "@/components/home/Banner";
import ImpactStories from "@/components/home/ImpactStories";
import PlatformFeatures from "@/components/home/PlatformFeature";


export default function Home() {
  return (
     <div className="h-30"> 
         <Banner />
         <PlatformFeatures />

         <ImpactStories />
      
        
     </div>
  );
}
