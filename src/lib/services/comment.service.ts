import type { Comment } from "$lib/types/comment";
import { API_PATH, del, get, post, put } from "$lib/utils/http-utils";

export type CommentPayload = Omit<Comment, "id" | "user">;

export async function createComment(comment: CommentPayload): Promise<Comment> {
  return await post(API_PATH.Comment, comment);
}

export async function updateComment(id: number, comment: CommentPayload): Promise<Comment> {
  return await put(`${API_PATH.Comment}/${id}`, comment);
}

export async function deleteComment(id: number): Promise<void> {
  return await del(`${API_PATH.Comment}/${id}`);
}

export async function getCommentsByPost(postId: number): Promise<Comment[]> {
  return await get(API_PATH.Comment, { postId });
}
