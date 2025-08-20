import { AlignVerticalDistributeEndIcon, DotIcon, Heading1, MapPin, PlusIcon, SaveIcon, ShareIcon, ThumbsDown, ThumbsUp } from "lucide-react";
import { NavLink } from "react-router";
import { Button } from "./ui/button";
import VideoDescription from "./VideoDescription";


export default function VideoInfo({ videoInfo, ...props }) {

    videoInfo = {
        title: "Example Title of the video | Example Title of the video | Example Title of the video | Example Title of the video | Example Title of the video | Example Title of the video.",
        location: "Nadiad",
        likesCount: 5000,
        viewsCount: 500000,
        timeAgo: "3 Days",
        category: "Solo Travel",
        channelTitle: "Renish Chandera",
        trailId: "abc",
        channelImageUrl: import('../assets/images/TestThumbnails/tbnl1.jpg'),
    }
    return (
        <section className="w-full bg-muter border-1 rounded-sm border-foreground m-2" {...props}>
            <section className="m-1 p-1">
                <h1 className="text-2xl">
                    {videoInfo.title}
                </h1>
            </section>
            <hr></hr>
            <section className="flex flex-row justify-start items-center text-chart-2 p-1 m-1">
                <span className='mx-1'><MapPin size={14} /></span>

                {<span className='mx-1 text-lg'>{videoInfo.location}</span>}
            </section>
                <hr></hr>
            <section className="flex flex-row justify-start items-center p-1 m-1" >
                <div className="flex flex-row justify-start items-center mr-2">
                    {videoInfo.viewsCount} views
                </div>
                <DotIcon size={14} className="m-2"/>
                <div className="flex flex-row justify-start items-center mr-2">
                    {videoInfo.timeAgo}
                </div>
            </section>
                <hr></hr>
            <section className="flex flex-row justify-start items-center m-1 p-1">
                <div className="flex flex-row justify-start items-center mr-2">
                    <span>{videoInfo.category && videoInfo.category}</span>
                </div>
            </section>
                <hr></hr>
            <section className="flex flex-row justify-start items-center m-1 p-1">
                <div className="flex flex-col justify-center items-center mr-2">
                    <ThumbsUp size={24}/>
                    <span>{videoInfo.likesCount} Likes</span>
                </div>
                <div className="flex flex-col justify-center items-center m-1 p-1">
                    <ShareIcon size={24}/>
                    <span>Share</span>
                </div>
                <div className="flex flex-col justify-center items-center m-1 p-1">
                    <PlusIcon size={24}/>
                    <span>Save</span>
                </div>
                {/* <div>
                    <ThumbsDown size={24}/>
                    <span>DisLikes</span>
                </div> */}
            </section >
                <hr></hr>
            <section className="flex flex-row justify-between items-center m-1 p-1">
                    <NavLink to={'/trail/' + videoInfo.trailId}>
                         <div className="flex flex-row justify-start items-center">
                        <img className="w-8 h-8 border rounded-full mr-1" src={videoInfo.channelImageUrl} alt="trail image" />
                         • 
                        <p className='ml-1'>{videoInfo.channelTitle}</p>
                        </div>
                    </NavLink>
                    <Button>
                        Subscribe Trail
                    </Button>
            </section>
            <section className="w-full max-h-full  border-1 rounded-sm bg-muted-foreground">
                <VideoDescription/>
            </section>
        </section>
    );
}