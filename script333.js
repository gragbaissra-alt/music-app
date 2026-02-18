const songs = [
  {
    title: "Song 1",
    artist: "Artist 1",
    albumCover: "https://via.placeholder.com/200", // placeholder image
    preview: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" // working audio
  },
  {
    title: "Song 2",
    artist: "Artist 2",
    albumCover: "https://via.placeholder.com/200",
    preview: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3"
  },
  {
    title: "Song 3",
    artist: "Artist 3",
    albumCover: "https://via.placeholder.com/200",
    preview: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3"
  }
];

function displaySongs(songs) {
  const container = document.getElementById("songs-container");
  songs.forEach(song => {
    const card = document.createElement("div");
    card.classList.add("song-card");
    card.innerHTML = `
      <img src="${song.albumCover}" alt="${song.title}">
      <h3>${song.title}</h3>
      <p>${song.artist}</p>
      <audio controls src="${song.preview}"></audio>
    `;
    container.appendChild(card);
  });
}

// Call the function
displaySongs(songs);


