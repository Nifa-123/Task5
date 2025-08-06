// 3. Print all numbers from 1 to 30. If the number is a multiple of 2 or 7, print it.

for (let i = 1; i <= 30; i++) {
  if (i % 2 == 0 && i % 7 == 0) {
    console.log(i + " Multiple of 2 and 7");
  } else if (i % 2 == 0) {
    console.log(i + " Multiple of 2");
  } else if (i % 7 == 0) {
    console.log(i + " Multiple of 7");
  }
}
