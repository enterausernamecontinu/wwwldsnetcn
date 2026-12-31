var jump = document.getElementById("jump");
if (jump) {
  jump.addEventListener("change", function () {
    if (this.value) location.href = this.value;
  });
}
