import testThumbnail1 from '../assets/images/TestThumbnails/tbnl1.jpg';
import testThumbnail2 from '../assets/images/TestThumbnails/tbnl2.jpg';
import testThumbnail3 from '../assets/images/TestThumbnails/tbnl3.jpg';
import testThumbnail4 from '../assets/images/TestThumbnails/tbnl4.jpg';
import VideoItem from './VideoItem';

export default function ExploreContent()
{
      const items = [];
        // const testThumbnail5 = "https://i.ytimg.com/vi/dTsAQuIiuV0/hq720.jpg?sqp=-oaymwEXCNAFEJQDSFryq4qpAwkIARUAAIhCGAE=&rs=AOn4CLDRY3wZyR_AlvaAItFUXVHHufZSZQ";
  for (let i = 0; i < 100; i++) {
    items.push(<VideoItem key={i} thumbnail={i%2 == 0?testThumbnail1:testThumbnail2} title={"Unexplored Tribal Village of India in Arunachal Pradesh | Ziro Valley | Northeast India"}
                        trail={"Traveller Renish" + i}
                        views={"3.7m"}
                        timeAgo={"12 days"}
                        locationTag={"Arunachal Pradesh"}
                        trailId={"12345"}
                        videoId={"12345"}
    />);
  }
    return(
        <>
            {
                items
            }      
        </>
    )
}