function goPrevPage() {
  const urlParams = new URLSearchParams(location.search);
  const page = Number(urlParams.get('page') || '1');
  if (page === 1) return;
  
  urlParams.set('page', page - 1);
  window.location.search = urlParams.toString();
}

function goNextPage() {
  const selector = location.pathname.startsWith('/weekly')
    ? 'body > main > div > div.weekly > div.next.commentTD > a[href]'
    : 'body > main > article > div.topics > div.next.commentTD > a[href]';

  const nextPageLink = document.querySelector(selector);
  if (!nextPageLink) return;

  window.location.href = nextPageLink.href;
}

document.addEventListener('keydown', function(event) {
  // "." 키가 눌렸을 때만 실행
  if (event.key === '.' || event.key === '>') {
    goNextPage();
  } else if (event.key === ',' || event.key === '<') {
    goPrevPage();
  }
});

