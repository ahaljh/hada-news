function getHeaderLinks() {
  return document.querySelector('body > header > nav > div.ltd').querySelectorAll('a[href]');
}

function getSelectedTabIndex() {
  const headerLinks = getHeaderLinks();
  let selectedIndex = -1;
  headerLinks.forEach((link, index) => {
    if (link.classList.contains('selected')) {
      selectedIndex = index;
    }
  });
  return selectedIndex;
}

function moveTab(direction) {
  console.log(`go${direction}Tab`);
  const headerLinks = getHeaderLinks();
  const selectedTabIndex = getSelectedTabIndex();
  
  const isValidMove = direction === 'Left' 
    ? selectedTabIndex > 0
    : selectedTabIndex < headerLinks.length - 1;
    
  if (isValidMove) {
    const targetIndex = direction === 'Left' 
      ? selectedTabIndex - 1 
      : selectedTabIndex + 1;
    headerLinks[targetIndex].click();
  }
}

function goLeftTab() {
  moveTab('Left');
}

function goRightTab() {
  moveTab('Right'); 
}

document.addEventListener('keydown', function(event) {
  if (event.shiftKey && event.key === 'ArrowLeft') {
    goLeftTab();
  } else if (event.shiftKey && event.key === 'ArrowRight') {
    goRightTab();
  }
});