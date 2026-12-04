// Runs before anything else on load: if Phantom has just sent the player back from a mobile
// sign-in, take its answer out of the address bar at once (so it isn't bookmarked or shared).
export const RETURN_PARAM = 'bvs_phantom';

export function takePhantomReturn() {
  const search = location.search;
  if (!new URLSearchParams(search.replace(/\?/g, '&')).has(RETURN_PARAM)) return null;
  history.replaceState(null, '', location.pathname);
  return search;
}
