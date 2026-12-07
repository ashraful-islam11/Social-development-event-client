import Banner from "@/components/home/Banner";
import FeaturedUpcomingBannerCard from "@/components/home/FeaturedUpcomingBannerCard";
import ImpactStories from "@/components/home/ImpactStories";
import PlatformFeatures from "@/components/home/PlatformFeature";
import SubscriptionSection from "@/components/home/Subscription";

import RecentUpcomingEventsSection from "@/components/shared/RecentUpcomingEventsSection";
import FooterSection from "../components/shared/Footer";


export default function Home() {
  return (
     <div className="h-30"> 
         <Banner />
         <PlatformFeatures />
         <RecentUpcomingEventsSection />

         <ImpactStories />
         <SubscriptionSection />
          <FooterSection />
        
        
     </div>
  );
}
