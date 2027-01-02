const share = document.querySelector('.share-app');
if (share && (navigator.share || navigator.clipboard)) {
  share.hidden = false;
  if (!navigator.share) share.textContent = 'Copy Play link';
  share.onclick = async () => {
    const url = share.dataset.url;
    const status = share.nextElementSibling;
    status.textContent = '';
    try {
      if (navigator.share) await navigator.share({title: document.querySelector('h1').textContent, url});
      else {
        await navigator.clipboard.writeText(url);
        status.textContent = ' Link copied';
      }
    } catch (error) {
      if (error.name !== 'AbortError') status.textContent = ' Copy the Google Play link above.';
    }
  };
}
