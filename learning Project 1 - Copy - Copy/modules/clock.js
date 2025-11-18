export function initClock() {
  const hr = document.getElementById('hrs');
  const mn = document.getElementById('min');
  const sc = document.getElementById('sec');
  const dhr = document.getElementById('hour');
  const dmn = document.getElementById('mins');
  const dsc = document.getElementById('secs');
  const dAm = document.getElementById('AM/PM');
  const numbers = document.querySelectorAll('.numbers span');

  if (!hr || !mn || !sc) return;

  function updateDigit(el, newValue) {
    if (!el) return;
    if (el.innerText !== newValue) {
      el.style.opacity = 0;
      setTimeout(() => {
        el.innerText = newValue;
        el.style.opacity = 1;
      }, 150);
    }
  }

  function updateClock() {
    const now = new Date();
    const h = now.getHours();
    const m = now.getMinutes();
    const ss = now.getSeconds();
    const s = now.getSeconds() + now.getMilliseconds() / 1000;

    if (dAm) dAm.innerText = h >= 12 ? 'PM' : 'AM';
    updateDigit(dhr, (h < 10 ? '0' : '') + h);
    updateDigit(dmn, (m < 10 ? '0' : '') + m);
    updateDigit(dsc, (ss < 10 ? '0' : '') + ss);

    // Glow logic
    const exactIndex = ss / 5;
    const currentIndex = Math.floor(exactIndex);
    const remainder = exactIndex - currentIndex;

    numbers.forEach((num, i) => {
      if (i === currentIndex && remainder < 0.5) {
        num.style.color = '#04fc43';
        num.style.textShadow = '0 0 20px #04fc43';
      } else {
        num.style.color = '#fff';
        num.style.textShadow = 'none';
      }
    });

    const secondAngle = s * 6;
    const minuteAngle = m * 6 + s * 0.1;
    const hourAngle = (h % 12) * 30 + m * 0.5;

    hr.style.transform = `rotateZ(${hourAngle}deg)`;
    mn.style.transform = `rotateZ(${minuteAngle}deg)`;
    sc.style.transform = `rotateZ(${secondAngle}deg)`;

    requestAnimationFrame(updateClock);
  }

  requestAnimationFrame(updateClock);
}
