let clickCount = 0;

function countClicks() {
clickCount ++;
document.getElementById('clickDisplay').innerText =
`Button clicked ${clickCount} time${ clickCount === 1 ? '' : 's'}`;
}

