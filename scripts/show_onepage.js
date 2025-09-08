function getNextPageNode(docObj) {
  const nextPageNode = docObj.querySelector('body > main > article > div.topics > div.next.commentTD');
  return nextPageNode;
}

function getNextPageUrl(docObj) {
  const nextPageNode = getNextPageNode(docObj);
  if (!nextPageNode) return null;
  
  const nextPageUrl = nextPageNode.querySelector('a').href;
  return nextPageUrl;
}

function getTopicList(docObj) {
  const topics = docObj.querySelectorAll('body > main > article > div.topics > div.topic_row');
  return topics;
}

function appendTopics(docObj, topics) {
  const topicParentNode = docObj.querySelector('body > main > article > div.topics');

  topics.forEach(topic => {
      topicParentNode.appendChild(topic);
  });
}

function removeNextPageNode(docObj) {
  const nextPageNode = getNextPageNode(docObj);
  if (!nextPageNode) return;
  nextPageNode.remove();
}

async function fetchAllPages(mainDocObj) {
  let nextPageUrl = getNextPageUrl(mainDocObj);
  if (nextPageUrl === null) return;

  removeNextPageNode(mainDocObj);

  while (nextPageUrl !== null) {
    console.log('fetching next page:', nextPageUrl);

    const response = await fetch(nextPageUrl);
    const text = await response.text();
    const parser = new DOMParser();
    const docObj = parser.parseFromString(text, 'text/html');
    const topics = getTopicList(docObj);
    appendTopics(mainDocObj, topics);
    nextPageUrl = getNextPageUrl(docObj);
  }
}

async function init() {
  try {
    await fetchAllPages(document);
    console.log('All pages fetched successfully');
  } catch (error) {
    console.error('Error fetching pages:', error);
  }
}

// URL에서 page 파라미터의 값을 추출합니다. 없으면 1을 기본값으로 사용합니다.
const urlParams = new URLSearchParams(window.location.search);
const page = urlParams.get('page') || '1';
console.log(page);


if (page === '1') {
  console.log('page is 1');
  (async () => {
    await init();
    console.log('Initialization completed');
  })().catch(error => {
    console.error('Error in initialization:', error);
  });
} else {
  console.log('page is not 1');
}


