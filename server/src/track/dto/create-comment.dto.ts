import type { ObjectId } from 'mongoose';

export interface CreateCommentDto {
  readonly username: string;
  readonly text: string;
  readonly trackId: ObjectId;
}
