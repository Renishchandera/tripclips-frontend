import SuggestedVideos from "../SuggestedVideos";
import VideoComments from "../VideoComments";
import VideoInfo from "../VideoInfo";
import VideoPlayer from "../VideoPlayer";
import { useLoaderData } from "react-router";

export default function VideoPlayerPage()
{
    return(
        <>
        <section className={`flex flex-col items-center justify-start w-full h-full p-1`}>
            <h1>This Is Video Player Path </h1>
            <VideoPlayer url={null}/>
            <VideoInfo/>
            <section className="w-full flex flex-row justify-between items-start">
                <VideoComments/>
                <SuggestedVideos/>
            </section>

        </section>

        </>
    );
}