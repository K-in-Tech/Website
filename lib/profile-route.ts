export function getProfileRoute(
  profileUserId: string,
  currentUserId?: string | null
) {
  if (profileUserId === currentUserId) {
    return "/dashboard";
  }

  return `/u/${profileUserId}`;
}
