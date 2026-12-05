/* Classic script, first in index.html: when Phantom sends a player back (?bvs_phantom=...), take its parameters out of the
   address bar and history before anything else runs. They (including a home-screen sign-in's handoff id, public key and
   one-trip dapp secret) are kept in memory only, for src/profile/phantomSheet.js. */
(function () {
  if (!/[?&]bvs_phantom=/.test(location.search)) return;
  window.__phantomCb = location.search;
  try {
    var q = new URLSearchParams(location.search.replace(/\?/g, '&').slice(1));
    ['bvs_phantom', 'bvs_h', 'bvs_hk', 'bvs_ds', 'phantom_encryption_public_key', 'nonce', 'data', 'errorCode', 'errorMessage'].forEach(function (k) { q.delete(k); });
    var rest = q.toString();
    history.replaceState(null, '', location.pathname + (rest ? '?' + rest : '') + location.hash);
  } catch (e) {
    window.__phantomCb = undefined;
  }
})();
