export default function RestCard({restInfo}){


    return(
        <div className="max-w-[280px] mb-2 transform transition duration-200 hover:scale-95">
        <img className="w-70 h-45 object-cover rounded-xl" src={"https://media-assets.swiggy.com/swiggy/image/upload/"+restInfo?.info?.cloudinaryImageId}></img>
        <div className="w-[95%] mx-auto mt-3">
        <div className="font-bold text-xl overflow-hidden">{restInfo?.info?.name}</div>
        <div className="flex gap-2 items-center">
          <svg
               xmlns="http://www.w3.org/2000/svg"
               viewBox="0 0 24 24"
               fill="currentColor"
               className="w-6 h-6 text-green-600"
            >
             <path
               fillRule="evenodd"
               d="M12 2.25l2.92 5.917 6.53.949-4.725 4.605 1.115 6.503L12 17.152l-5.84 3.072 1.115-6.503L2.55 9.116l6.53-.949L12 2.25z"
               clipRule="evenodd"
            />
          </svg>
        <span className="text-lg">{restInfo?.info?.avgRating}</span>
        <span className="text-lg font-semibold">{restInfo?.info?.sla?.slaString}</span>
        </div> 
        <div className="text-gray-500 text-xl mt-1 h-7 overflow-hidden">{restInfo?.info?.cuisines.join(" ")}</div>
        </div>
        </div>
    )
}