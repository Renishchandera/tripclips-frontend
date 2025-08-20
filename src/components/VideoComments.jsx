import { Input } from "./ui/input";
import Comment from "./Comment";
import { SendIcon } from "lucide-react";
import { Button } from "./ui/button";

export default function VideoComments()
{
    const comments = [
        {
            trailId: "RenishChandera",
            comment: "This is the comment text of the video.",
            id: "xyz"
        },
        {
            trailId: "RenishChandera",
            comment: "This is the Long comment text of the video.This is the Long comment text of the video.This is the Long comment text of the video.This is the Long comment text of the video.",
            id: "abc"
        },
        {
            trailId: "RenishChandera",
            comment: "This is the comment text of the video.",
            id: "add"
        },
        {
            trailId: "RenishChandera",
            comment: "This is the comment text of the video.",
            id: "xdd"
        },
    ]
    return(
        <section className="w-5/8 min-h-dvh m-1 broder-1 rounded-sm bg-muted-foreground flex flex-col justify-start items-center p-1">
            <div className="w-full p-1 border-1 rounded-sm bg-secondary mb-2 flex flex-row items-center">
                {/* User Comment Input Section */}
                <Input type={"text"} className={"mx-2"} placeholder={"Write Your Comment Here..."}></Input>
                <Button>Post</Button>
            </div>
           <div className="w-full border-1 rounded-sm bg-secondary">
            {/* all comments */}
            {comments.map((comment => {
                return (
                  <Comment key={comment.id}  commentData={comment}></Comment>  
                );
            }))}
            {comments.map((comment => {
                return (
                  <Comment key={comment.id}  commentData={comment}></Comment>  
                );
            }))}
            {comments.map((comment => {
                return (
                  <Comment key={comment.id}  commentData={comment}></Comment>  
                );
            }))}
            {comments.map((comment => {
                return (
                  <Comment key={comment.id}  commentData={comment}></Comment>  
                );
            }))}
           </div>
        </section>
    );
}