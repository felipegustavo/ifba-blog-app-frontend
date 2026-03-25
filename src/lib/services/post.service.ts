import type { Post, PostPageResponse, PostPayload } from "$lib/types/post";
import { API_PATH, del, get, post, put } from "$lib/utils/http-utils";

export async function getPostById(id: number): Promise<Post> {
  return await get(API_PATH.Post + "/" + id);
}

export async function createPost(payload: PostPayload): Promise<Post> {
  return await post(API_PATH.Post, payload, undefined, true);
}

export async function updatePost(id: number, payload: PostPayload): Promise<Post> {
  return await put(`${API_PATH.Post}/${id}`, payload, undefined, true);
}

export async function deletePost(id: number): Promise<void> {
  return await del(`${API_PATH.Post}/${id}`, undefined, true);
}

export async function getAllPosts(page: number, size: number): Promise<PostPageResponse> {
  return await get(API_PATH.Post, { page, size });
}

export async function getPostsByUser(
  userId: number,
  page: number,
  size: number
): Promise<PostPageResponse> {
  return await get(API_PATH.Post, { userId, page, size });
}

export async function getPostsByCategory(
  categoryId: number,
  page: number,
  size: number
): Promise<PostPageResponse> {
  return await get(API_PATH.Post, { categoryId, page, size });
}

export async function getPostsByKeyword(
  keyword: string,
  page: number,
  size: number
): Promise<PostPageResponse> {
  return await get(API_PATH.Post, { keyword, page, size });
}
