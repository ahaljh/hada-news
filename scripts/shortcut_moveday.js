function goDay(dayText) {
  const navLinks = document.querySelectorAll('body > main > article > div.pastnav > a');
  const dayLink = Array.from(navLinks).find(link => link.textContent === dayText);

  if (dayLink) {
    window.location.href = dayLink.href;
  }  
}

function goPrevDay() {
  goDay('하루전');
}

function goNextDay() {
  goDay('다음날');
}
  
document.addEventListener('keydown', function(event) {
// "." 키가 눌렸을 때만 실행
if (event.key === '.' || event.key === '>') {
    goNextDay();
} else if (event.key === ',' || event.key === '<') {
    goPrevDay();
}
});
  
  