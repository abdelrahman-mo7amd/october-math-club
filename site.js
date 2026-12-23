// this file runs on both pages so dont delete it or ur cooked

// make the paper edges look all ripped n stuff
let tears = document.querySelectorAll('.tear');

tears.forEach(function (tear) {
  let points = [];

  for (let i = 0; i <= 120; i++) {
    // wavy + random = looks torn fr fr
    let height = 8 + 7 * Math.sin(i / 7) + Math.random() * 9;
    points.push(i / 1.2 + '% ' + height + 'px');
  }

  tear.style.clipPath = 'polygon(' + points.join(',') + ',100% 100%,0 100%)';
});


// only do the moving stuff if the person is cool w animations
if (!window.matchMedia('(prefers-reduced-motion:reduce)').matches) {

  // chop the goal sentence into words so they light up one at a time, hella clean
  document.querySelectorAll('[data-words]').forEach(function (element) {
    let words = element.textContent.split(' ');
    element.style.setProperty('--n', words.length + 1);

    let newHtml = [];
    for (let i = 0; i < words.length; i++) {
      newHtml.push('<span style="--i:' + i + '">' + words[i] + '</span>');
    }
    element.innerHTML = newHtml.join(' ');
  });

  // stuff slides in while u scroll. --p goes from 0 to 1 n the css does the rest, ez
  function reveal() {
    document.querySelectorAll('[data-p]').forEach(function (element) {
      let top = element.getBoundingClientRect().top;
      let amount = (window.innerHeight - top) / (window.innerHeight * 0.6);
      amount = Math.max(0, Math.min(1, amount));
      element.style.setProperty('--p', amount.toFixed(3));
    });
  }

  window.addEventListener('scroll', reveal, { passive: true });
  window.addEventListener('resize', reveal);
  reveal();
}
