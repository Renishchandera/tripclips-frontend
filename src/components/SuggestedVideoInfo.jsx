// thumbnail small, title, timeago, location


export default function()
{
    return(
        <section className="flex flex-row justify-between items-center p-1">
            <div className="w-3/8 mx-1">
                <img className="rounded-sm " src="https://i.ytimg.com/vi/dTsAQuIiuV0/hq720.jpg?sqp=-oaymwEXCNAFEJQDSFryq4qpAwkIARUAAIhCGAE=&rs=AOn4CLDRY3wZyR_AlvaAItFUXVHHufZSZQ" alt="" />
            </div>
            <div className="w-5/8">
                <div>
                    <p>
                        This is the Suggested Video Title.
                    </p>
                </div>
                <div>
                    <span>
                        video channel name
                    </span>
                </div>
                <div>
                    <span>
                        {30000} views
                    </span>
                    <span>
                        {2} days ago
                    </span>
                </div>
            </div>
        </section>
    );
}