// src/components/UploadVideoDirect.jsx
import { useState } from "react";

export default function UploadVideoDirect() {
  const [file, setFile] = useState(null);
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [progress, setProgress] = useState(0);
  const API = import.meta.env.VITE_API_URL || "http://localhost:5000";

  const uploadDirect = async () => {
    if (!file) return alert("Choose a file");

    // 1) Ask backend for a signature
    const sigRes = await fetch(`${API}/api/uploads/cloudinary-signature`);
    const { timestamp, signature, cloudName, apiKey } = await sigRes.json();

    // 2) Upload to Cloudinary directly
    const form = new FormData();
    form.append("file", file);
    form.append("api_key", apiKey);
    form.append("timestamp", timestamp);
    form.append("signature", signature);
    form.append("folder", "travel_videos");
    form.append("resource_type", "video");

    const xhr = new XMLHttpRequest();
    xhr.open("POST", `https://api.cloudinary.com/v1_1/${cloudName}/video/upload`);
    xhr.upload.onprogress = (e) => {
      if (e.lengthComputable) setProgress(Math.round((e.loaded / e.total) * 100));
    };
    xhr.onload = async () => {
      if (xhr.status >= 200 && xhr.status < 300) {
        const result = JSON.parse(xhr.responseText);
        // 3) Persist metadata in your DB
        const res = await fetch(`${API}/api/videos`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            title,
            description: desc,
            publicId: result.public_id,
            secureUrl: result.secure_url,
            duration: result.duration,
          })
        });
        const saved = await res.json();
        console.log("Saved:", saved);
        alert("Uploaded!");
      } else {
        alert("Cloudinary upload failed");
      }
    };
    xhr.onerror = () => alert("Network error");
    xhr.send(form);
  };

  return (
    <div style={{ maxWidth: 480 }}>
      <h2>Upload (direct to Cloudinary)</h2>
      <input type="text" placeholder="Title" value={title} onChange={e=>setTitle(e.target.value)} />
      <textarea placeholder="Description" value={desc} onChange={e=>setDesc(e.target.value)} />
      <input type="file" accept="video/*" onChange={e=>setFile(e.target.files[0])}/>
      <button onClick={uploadDirect}>Upload</button>
      {progress>0 && <p>Progress: {progress}%</p>}
    </div>
  );
}
