import{GroceryGridCards} from "../util/groceryData"
import GroceryCard from "./groceryCard"
export default function GroceryOption(){

    return(
        <>
            <h1 className="text-2xl font-bold mt-30 ml-30 ">Shop groceries on Instamart</h1>
         <div className="container mx-auto flex flex-nowrap overflow-x-auto mt-5 gap-10 ">
                    {
                        GroceryGridCards.map((foodData)=><GroceryCard key={foodData.id} foodData={foodData}></GroceryCard>)
                    }
                </div>
        </>
    )
}