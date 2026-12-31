import { imageGridCards } from "../util/foodData"
import FoodCard from "./foodCard"


export default function FoodOption(){

    return(
        < >
        <h1 className="text-2xl font-bold mt-30 ml-40 ">Order our best food options</h1>
        <div className="w-[80%] container mx-auto flex flex-wrap mt-5 gap-3 ">
            {
                imageGridCards.map((foodData)=><FoodCard key={foodData.id} foodData={foodData}></FoodCard>)
            }
        </div>
        </>
    )
}