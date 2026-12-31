 

 export default function DineCard({RestData}){

    return(
        <div className="max-w-sm flex-none">
            <a target="_blank" href={RestData?.cta?.link}>
            <div className="relative">
                <img className="w-90 h-50 objest-cover rounded-2xl" src={"https://media-assets.swiggy.com/swiggy/image/upload/"+RestData?.info?.mediaFiles[0]?.url}></img>
                <p className="absolute bottom-2 left-2 text-xl font-bold text-white z-10">{RestData?.info?.name}</p>
                <p className="absolute bottom-2 right-2 text-xl font-bold text-white z-10">{RestData?.info?.rating?.value}</p>
                <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/80 to-transparent pointer-events-none" />
            </div>
            </a>
        </div>
    )
 }