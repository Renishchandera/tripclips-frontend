import { useState, useCallback, useEffect } from 'react';
import VideoItem from '../VideoItem';
import { Button } from '../ui/button';
import { useLoaderData, useNavigate, useNavigation } from 'react-router';

export default function ExploreContent() {
  const data = useLoaderData();
  const navigation = useNavigation();
  const isLoading = navigation.state === 'loading';
  const items = [];
  console.log("Data in Explore page");
  console.log(data);
  // const testThumbnail5 = "https://i.ytimg.com/vi/dTsAQuIiuV0/hq720.jpg?sqp=-oaymwEXCNAFEJQDSFryq4qpAwkIARUAAIhCGAE=&rs=AOn4CLDRY3wZyR_AlvaAItFUXVHHufZSZQ";
  for (let i = 0; i < 10; i++) {
    items.push(<VideoItem videoItemData={data?.data[i]} key={i}/>);
  }
  return (
    <>
      {isLoading && <h2>Fetching Videos....</h2>}
        {
          items
        }
    </>
  )
}