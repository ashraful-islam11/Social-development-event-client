



const eventDetailsPage = async ({params}) => {
    const {eventDetails} = await params ;
    const res = await fetch(`${process.env.NEXT_PUBLIC_SOCIAL_DEVELOPMENT_SERVER_BASE_URL}/socialEvent/${eventDetails}`)
    const result = await res.json() ;
    console.log(result);


    return (
        <div>
            
        </div>
    );
};

export default eventDetailsPage;