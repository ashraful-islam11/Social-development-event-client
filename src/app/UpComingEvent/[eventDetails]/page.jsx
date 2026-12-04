

const eventDetailsPage = async ({params}) => {
    const {eventDetails} = await params ;
    const res = await fetch(`${process.env.NEXT_PUBLIC_SOCIAL_DEVELOPMENT_SERVER_BASE_URL}/socialEvent/${eventDetails}`)
    const result = await res.json() ;
    console.log(result);


    return (
        <div>
            <h2> Event details page </h2>
            <p> event details page is start </p>
            
        </div>
    );
};


export default eventDetailsPage;