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

    const lectureCount = document.getElementById("lectureCount");
    if (lectureCount) {
        lectureCount.textContent = videos.length;
    }

    if (videos.length === 0) {
        container.innerHTML = '<p class="videos-state">No videos available in this category.</p>';
        return;
    }

    videos.forEach((video, index) => {

        const videoCard = document.createElement("article");
        videoCard.className = "video-card";
        videoCard.style.setProperty("--card-index", index);

        const cardHeader = document.createElement("header");
        cardHeader.className = "video-card-header";

        const number = document.createElement("span");
        number.className = "video-number";
        number.textContent = String(index + 1).padStart(2, "0");

        const title = document.createElement("h3");
        title.textContent = video.title || "Untitled video";

        cardHeader.appendChild(number);
        cardHeader.appendChild(title);

        const description = document.createElement("p");
        description.className = "video-description";
        description.textContent = video.description || "A recorded session from Al-Abroor Madrasah.";

        const media = document.createElement("div");
        media.className = "video-media";

        const mediaLabel = document.createElement("span");
        mediaLabel.className = "video-media-label";
        mediaLabel.textContent = "WATCH SESSION";

        const iframe = document.createElement("iframe");
        iframe.src = `https://drive.google.com/file/d/${encodeURIComponent(video.driveFileId)}/preview`;
        iframe.allow = "autoplay; fullscreen";
        iframe.allowFullscreen = true;
        iframe.loading = "lazy";
        iframe.title = video.title || "Video player";

        media.appendChild(mediaLabel);
        media.appendChild(iframe);

        videoCard.appendChild(cardHeader);
        videoCard.appendChild(description);
        videoCard.appendChild(media);

        container.appendChild(videoCard);

    });

}
