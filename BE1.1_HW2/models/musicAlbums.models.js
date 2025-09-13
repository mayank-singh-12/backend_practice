const mongoose = require("mongoose");

const MusicAlbumsSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    artist: { type: String, required: true },
    genre: {
      type: String,
      enum: [
        "Rock",
        "Pop",
        "Hip-Hop",
        "Jazz",
        "Classical",
        "Country",
        "Electronic",
        "R&B",
        "Reggae",
        "Indie",
      ],
    },
    releaseYear: Number,
    recordLabel: String,
    format: String,
    isExplicit: { type: Boolean, default: false },
    isAvailableOnStreaming: { type: Boolean, default: true },
    isFeatured: { type: Boolean, default: false },
  },
  {
    timestamps: true,
  }
);

const MusicAlbums = mongoose.model("MusicAlbum", MusicAlbumsSchema);

module.exports = MusicAlbums;
