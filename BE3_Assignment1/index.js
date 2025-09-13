const express = require("express");
require("dotenv").config();
const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Hello, This is Express Assignment Server.");
});

const albums = [
  { id: 1, title: "Abbey Road", artist: "The Beatles", year: 1969 },

  {
    id: 2,
    title: "The Dark Side of the Moon",
    artist: "Pink Floyd",
    year: 1973,
  },

  { id: 3, title: "Thriller", artist: "Michael Jackson", year: 1982 },
];

app.post("/albums", (req, res) => {
  const newAlbum = req.body;

  if (!newAlbum.title || !newAlbum.artist || !newAlbum.year) {
    res.status(401).json({ error: "Title, artist and year required." });
  } else {
    albums.push(newAlbum);
    res.status(200).json({ message: "New album added", album: newAlbum });
  }
});

app.get("/albums", (req, res) => {
  res.send(albums);
});

app.delete("/albums/:id", (req, res) => {
  const albumId = parseInt(req.params.id);
  const index = albums.findIndex((album) => album.id === albumId);
  if (index == -1) {
    res.status(401).json({ error: "Album not found." });
  } else {
    albums.splice(index, 1);
    res.status(200).json({ message: "Album deleted successfully" });
  }
});

app.post("/albums/:id", (req, res) => {
  const albumId = parseInt(req.params.id);
  const updatedAlbum = req.body;
  const albumToUpdate = albums.find((album) => album.id === albumId);
  if (!albumToUpdate) {
    res.status(401).json({ error: "Album not found." });
  } else {
    if (!updatedAlbum.title || !updatedAlbum.artist || !updatedAlbum.year) {
      res.status(401).json({ error: "Title, artist and year" });
    } else {
      Object.assign(albumToUpdate, updatedAlbum);
      res
        .status(200)
        .json({ message: "ALBUM deleted successfully.", album: updatedAlbum });
    }
  }
});

const PORT = process.env.PORT;
app.listen(PORT, () => {
  console.log("Server running on Port:", PORT);
});
