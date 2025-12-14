import { FC } from "react";
import { Track } from "../types/track";
import TrackItem from "./TrackItem";

interface TrackListProps {
  tracks: Track[];
}

const TrackList: FC<TrackListProps> = ({ tracks }) => {
  return (
    <div className="flex flex-col gap-3 items-start">
      {tracks.map((track) => {
        return <TrackItem key={track._id} track={track} />;
      })}
    </div>
  );
};

export default TrackList;
