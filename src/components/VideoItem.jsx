import {MapPin} from 'lucide-react';
import { useCallback } from 'react';
import { NavLink, Link } from "react-router";


export default function VideoItem({thumbnail,videoId, title,locationTag, trail,trailId, views, timeAgo,...props}) {
    return (
        <>
            <Link to={"/video/" + videoId}>
            <div className={`w-80 m-1 p-1 hover:bg-muted-foreground text-primary`} >
                <img className="border rounded-sm" src={thumbnail} alt="Video thumbnail" />
                <div className="video-info">
                    <h4 className='leading-6 line-clamp-2 text-link-blue'>{title}</h4>
                   
                        <NavLink to={'/trail/' + trailId}>
                         <div className="flex flex-row justify-start items-center">
                        <img className="w-8 h-8 border rounded-full mr-1" src={thumbnail} alt="trail image" />
                         • 
                        <p className='ml-1'>{trail}</p>
                        </div>
                        </NavLink>
                
                    <div className="flex flex-row justify-start items-center text-chart-2">
                        <span className='mx-1'><MapPin size={14}/></span>

                        {locationTag && <span className='mx-1'>{locationTag}</span>}
                    </div>
                    <p>{views} Views • {timeAgo} Ago</p>
                </div>
            </div>
            </Link>
        </>
    )
}