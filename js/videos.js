import { db } from './firebase.js';

import {
    collection,
    query,
    where,
    getDocs
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";


/**
 * Fetch videos based on the selected category.
 */
export async function fetchVideos(category) {

    try {

        const videosRef = collection(db, "videos");

        const videosQuery = query(
            videosRef,
            where("category", "==", category),
            where("published", "==", true)
        );

        const snapshot = await getDocs(videosQuery);

        const videos = snapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        }));

        return videos;

    } catch (error) {

        console.error("Error fetching videos:", error);

        return [];

    }
}


/**
 * Display videos on the page.
 */
export async function loadVideos(category) {

    const container = document.getElementById("videosContainer");

    if (!container) return;

    container.innerHTML = '<p class="videos-state">Loading videos...</p>';

    const videos = await fetchVideos(category);

    container.innerHTML = "";

    if (videos.length === 0) {
        container.innerHTML = '<p class="videos-state">No videos available in this category.</p>';
        return;
    }

    videos.forEach(video => {

        const videoCard = document.createElement("div");
        videoCard.className = "video-card";

        const title = document.createElement("h3");
        title.textContent = video.title || "Untitled video";

        const description = document.createElement("p");
        description.textContent = video.description || "";

        const iframe = document.createElement("iframe");

        iframe.src =
            `https://drive.google.com/file/d/${encodeURIComponent(video.driveFileId)}/preview`;

        iframe.width = "100%";
        iframe.height = "250";
        iframe.allow = "autoplay";
        iframe.allowFullscreen = true;
        iframe.loading = "lazy";
        iframe.title = video.title || "Video player";

        videoCard.appendChild(title);
        videoCard.appendChild(description);
        videoCard.appendChild(iframe);

        container.appendChild(videoCard);

    });

}
