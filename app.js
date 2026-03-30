function countPositivesSumNegatives(arr) {
  if (arr === null || arr.length === 0 ) {
    return [];
  } 

  let countOfPositives = 0;
  let sumOfNegatives = 0;

  for (key of arr) {
    // agar key > 0 bo'lsa countOfPositives ni birga oshirish kerak
    if (key > 0) {
      countOfPositives += 1;
    } else {
      sumOfNegatives += key;
    }
    // agar key < 0 bo'lsa key ni sumOfNegatives ga qo'shish kerak
  }

  return [countOfPositives, sumOfNegatives];
}

console.log(countPositivesSumNegatives([1, 2, 3, 4, -1, -2, -3, -5])); // [4, -11]
console.log(countPositivesSumNegatives([])); // []
console.log(countPositivesSumNegatives(null)); // []
