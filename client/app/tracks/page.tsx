"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Track } from "../types/track";
import TrackList from "../components/TrackList";

const Tracks = () => {
  const [tracks, setTracks] = useState<Track[]>([]);
  // const tracks: Track[] = [
  //   {
  //     _id: "1",
  //     name: "Track Name 1",
  //     artist: "Artist",
  //     listener: 5,
  //     comments: [],
  //     text: "Text here...",
  //     picture: "localhost:5000/image/953131eb-4a4b-4d5d-855c-2cfc8027511f.png",
  //     audio: "localhost:5000/audio/602b6639-6ec9-4e68-9ce9-5947dc2d3ccb.mp3",
  //   },
  //   {
  //     _id: "2",
  //     name: "Track Name 2",
  //     artist: "Artist 2",
  //     listener: 10,
  //     comments: [],
  //     text: "Text here 2...",
  //     picture: "localhost:5000/image/953131eb-4a4b-4d5d-855c-2cfc8027511f.png",
  //     audio: "localhost:5000/audio/602b6639-6ec9-4e68-9ce9-5947dc2d3ccb.mp3",
  //   },
  // ];

  useEffect(() => {
    const fetchTracks = async () => {
      const response = await fetch("http://localhost:5000/tracks");
      const data = await response.json();
      setTracks(data);
    };
    fetchTracks();
  }, []);

  return (
    <section className="mx-auto max-w-5xl w-full p-10">
      <div className="flex items-center justify-between gap-2 mb-4 md:mb-6">
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold">
          Track List
        </h1>
        <Link
          className="py-2 px-5 bg-white transition duration-300 hover:bg-slate-200 text-black rounded-2xl"
          href={"/tracks/create"}
        >
          Load
        </Link>
      </div>
      <TrackList tracks={tracks} />
    </section>
  );
};

export default Tracks;
