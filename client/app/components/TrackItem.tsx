"use client";

import { FC } from "react";
import { useRouter } from "next/navigation";
import { Track } from "../types/track";
import { Play, Pause, Trash } from "lucide-react";

interface TrackItemProps {
  track: Track;
  active?: boolean;
  onPlay?: (track: Track) => void;
  onClick?: (track: Track) => void;
}

const TrackItem: FC<TrackItemProps> = ({
  track,
  active = false,
  onPlay,
  onClick,
}) => {
  const router = useRouter();
  return (
    <div
      className={`flex w-full items-center justify-between p-3 rounded-xl cursor-pointer border-gray-400 hover:border-gray-200 transition duration-300 border
      `}
      onClick={() => {
        onClick?.(track);
        router.push(`/tracks/${track._id}}`);
      }}
    >
      <div className="flex items-center gap-3">
        <button
          onClick={(e) => {
            e.stopPropagation();
            onPlay?.(track);
          }}
          className="p-2 rounded-full hover:bg-gray-900 cursor-pointer transition"
        >
          {active ? <Pause size={20} /> : <Play size={20} />}
        </button>
        <img
          src={track.picture}
          alt={track.name}
          className="w-14 h-14 object-cover rounded-lg"
        />
        <div>
          <h3 className="text-lg font-semibold">{track.name}</h3>
          <p className="text-sm text-gray-500">{track.artist}</p>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button
          onClick={(e) => {
            // delete track here
          }}
          className="p-2 rounded-full hover:bg-gray-900 cursor-pointer transition"
        >
          <Trash size={15} />
        </button>
      </div>
    </div>
  );
};

export default TrackItem;
