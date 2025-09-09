// src/loaders/videoLoader.js
import api from '../../components/utils/axiosInstance'

export default async function VideoPlayerPageLoader({ params }) {
  try {
    const { videoid } = params; // comes from /video/:videoid route
    console.log(params);
     if (!videoid) {
      throw new Response("Invalid video ID", { status: 400 });
    }
    const res = await api.get(`/videos/${videoid}`);
    return res.data; // this will be passed into useLoaderData()
  } catch (err) {
   // Customize error handling: 404 if not found, else generic
    if (err.response?.status === 404) {
      throw new Response("Video not found", { status: 404 });
    }
    throw new Response("Something went wrong", { status: 500 });
  }
}
