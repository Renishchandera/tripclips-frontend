// export default async function ExplorePageLoader({params})
// {
//   try{
//       const url = 'https://api.freeapi.app/api/v1/public/youtube/videos?page=1&limit=10&query=javascript&sortBy=keep%2520one%253A%2520mostLiked%2520%257C%2520mostViewed%2520%257C%2520latest%2520%257C%2520oldest';
//     const options = { method: 'GET', headers: { accept: 'application/json' } };

//      const response = await fetch(url, options);
//      response.then(()=>{
//         console.log("Data Fetched Successfully");
//      })
//      .catch(()=>{
//         console.log("Failed To Fetch Data");
//      })
//     const dataResponse = await response.json();
//     console.log(dataResponse.data.data);
//     return {
//         message: "Fetching Videos....",
//         data: dataResponse.data.data
//     };
//   }catch(e)
//   {
//     console.log(e.message);
//   }
// }