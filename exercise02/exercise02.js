let mang = [3, 7, 12, 25, 40];
let so = Number(prompt("Nhập một số:"));
let coSo = false;
for (let i = 0; i < mang.length; i++) {
  if (mang[i] === so) {
    coSo = true;
  }
}
if (coSo) {
  alert('Bingo');
} else {
  alert('Chúc bạn may mắn lần sau');
}