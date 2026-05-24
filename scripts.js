const btn = document.querySelector(".btn-6");

btn.addEventListener("mouseenter", function (e) {

  const x = e.pageX - btn.offsetLeft;
  const y = e.pageY - btn.offsetTop;

  const span = btn.querySelector("span");

  span.style.left = x + "px";
  span.style.top = y + "px";
});

btn.addEventListener("mouseout", function (e) {

  const x = e.pageX - btn.offsetLeft;
  const y = e.pageY - btn.offsetTop;

  const span = btn.querySelector("span");

  span.style.left = x + "px";
  span.style.top = y + "px";
});