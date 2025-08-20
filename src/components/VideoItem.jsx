import {DotIcon, MapPin} from 'lucide-react';
import { useCallback } from 'react';
import { NavLink, Link } from "react-router";


export default function VideoItem({videoItemData,...props}) {
    return (
        <>
            <Link to={"/video/" + videoItemData?.items.id}>
            <div className={`w-80 m-1 p-1 hover:bg-muted-foreground text-primary`} >
                <img className="border rounded-sm" src={videoItemData?.items.snippet.thumbnails.maxres.url} alt="Video thumbnail" />
                <div className="video-info">
                    <h4 className='leading-6 line-clamp-2 text-link-blue'>{videoItemData?.items.snippet.title}</h4>
                   
                        <NavLink to={'/trail/' + videoItemData?.items.snippet.channelId}>
                         <div className="flex flex-row justify-start items-center">
                        <img className="w-8 h-8 border rounded-full mr-1" src={videoItemData?.items.snippet.thumbnails.default.url} alt="trail image" />
                         • 
                        <p className='ml-1'>{videoItemData?.items.channelTitle}</p>
                        </div>
                        </NavLink>
                
                    <div className="flex flex-row justify-start items-center text-chart-2">
                        <span className='mx-1'><MapPin size={14}/></span>

                        {true && <span className='mx-1'>{"locationTag"}</span>}
                    </div>
                    <p>{videoItemData?.items.statistics.viewCount} Views {<DotIcon/>} {"timeAgo"} Ago</p>
                </div>
            </div>
            </Link>
        </>
    )
}