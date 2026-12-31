import { useEffect, useState } from "react";
import RestCard from "./restCard";

export default function Restaurant(){

const[RestData, SetRestData] = useState([])

  useEffect(()=>{

    async function fetchData() {
        const proxyServer ="https://corsproxy.io/?"
        const SwiggyAPI = "https://www.swiggy.com/dapi/restaurants/list/v5?lat=30.3275&lng=78.0325&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING"
        const response = await fetch(proxyServer+encodeURIComponent(SwiggyAPI));
        const data = await response.json();
        SetRestData(data?.data?.cards[1]?.card?.card?.gridElements?.infoWithStyle?.restaurants);
    }

    fetchData();
  },[])

  return(
    <div className="flex flex-wrap w-[80%] mx-auto mt-20 gap-5">
        {
            RestData.map((restInfo)=><RestCard key={restInfo?.info?.id} restInfo={restInfo}></RestCard>)
        }
    </div>
  )
}