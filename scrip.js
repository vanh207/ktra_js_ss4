let n = 20;
if (n % 2 === 0) {
  console.log(`số ${n} là số chẵn`);
} else {
  console.log(`Số ${n} là số lẻ`);
}
if (n === 0) {
  console.log(`n là số 0`);
} else if (n > 0) {
  console.log(`n là số dương`);
} else {
  console.log(`n là số âm`);
}
let i;
if (n > 0) {
  for (i = 1; i <= n; i++) {
    console.log(i);
  }
} else if (n <= 0) {
  console.log(`Giá trị n không hợp lệ để tạo dãy số`);
}
