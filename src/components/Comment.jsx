// comment text, username, user avatar

import { NavLink } from "react-router";

export default function ({ commentData }) {
    
    return (
        <div className="bg-ring m-1 p-1 rounded-sm flex flex-col items-start justify-center">
            <NavLink to={"/trail/" + commentData.trailId}>
                <div className="flex flex-row justify-start items-center">

                    {/* user info */}
                    <div className="mx-1">
                        <img className="h-5 w-5 rounded-full" src="https://i.ytimg.com/vi/dTsAQuIiuV0/hq720.jpg?sqp=-oaymwEXCNAFEJQDSFryq4qpAwkIARUAAIhCGAE=&rs=AOn4CLDRY3wZyR_AlvaAItFUXVHHufZSZQ" alt="" />
                    </div>
                    <hr></hr>
                    <div className="mx-1">

                        <span>{commentData.trailId}</span>

                    </div>
                </div>
            </NavLink>
            <div>
                {/* comment */}
                <p className="">
                    {commentData.comment}
                </p>
            </div>
        </div>
    );
}