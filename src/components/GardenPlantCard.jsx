import { Link } from "react-router";
function GardenPlantCard({ gardenPlant }){
    const plant=gardenPlant.plant;

    return(
        <>
            <Link to={`/garden/${gardenPlant._id}`}>
                View Details
            </Link>
            
            <article>
                {plant?.image ?(
                    <img
                    src={plant.image}
                    alt={plant.commonName}
                    width="200"
                    />
                ):(
                    <p>No image available</p>
                )}

                <h2> {gardenPlant.customName||plant?.commonName}
                </h2>

                <p>Plant:{plant?.commonName}</p>

                <p>Scientific Name:{plant?.scientificName}</p>
                
                <p>Status:{gardenPlant.status}</p>

                <p>
                    Watering Frequency:{" "}
                    {gardenPlant.wateringFrequency || "Not specified"}
                </p>
            </article>
        </>
    );
}

export default GardenPlantCard;