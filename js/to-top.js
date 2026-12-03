// 全站「回到顶部」按钮：往下滚超过大半屏后出现在右下角，点一下平滑回到最上面。样式在 custom.css。
(function () {
  if (document.getElementById('fa-top')) return;
  var b = document.createElement('button');
  b.type = 'button'; b.id = 'fa-top'; b.title = '回到顶部'; b.setAttribute('aria-label', '回到顶部'); b.textContent = '↑';
  b.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });
  document.body.appendChild(b);
  function upd() { b.classList.toggle('show', window.scrollY > window.innerHeight * 0.8); }
  window.addEventListener('scroll', upd, { passive: true }); upd();
})();
