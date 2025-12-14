import { Comment } from "./comment";

export interface Track {
  _id: string;
  name: string;
  artist: string;
  text: string;
  listener: number;
  picture: string;
  audio: string;
  comments: Comment[];
}
