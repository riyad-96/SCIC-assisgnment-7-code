//! Problem 1: Reverse a String (Record)
//? Solution:

function reverseString(string = '') {
  return string.split('').reverse().join('');
}

// console.log(reverseString('hello'));



//! Problem 2: Count Vowels in a String (Record)
//? Solution:

function countVowels(string = '') {
  string = string.toLowerCase();

  const vowels = 'aeiou';
  let count = 0;

  for (const s of string) {
    if (vowels.includes(s)) count += 1;
  }
  return count;
}

// console.log(countVowels('programming'));



//! Problem 3: Check for Palindrome (Record)
//? Solution:

function checkPalindrome(string = '') {
  const reversed = string.split('').reverse().join('');
  return string === reversed;
}

// console.log(checkPalindrome('madam'));
// console.log(checkPalindrome('hello'));



//! Problem 4: Find the Maximum Number
//? Solution:

function findLargestNumber(numberArray = []) {
  let largest = numberArray[0];

  for (const num of numberArray) {
    if (num > largest) largest = num;
  }

  return largest;
}

// console.log(findLargestNumber([5, 1, 9, 3]));



//! Problem 5: Remove Duplicates from an Array (Record)
//? Solution:

function removeDuplicateNumbers(numberArray = []) {
  const uniqueArray = [];

  for (const num of numberArray) {
    if (!uniqueArray.includes(num)) uniqueArray.push(num);
  }

  return uniqueArray;
  // return [...new Set(numberArray)];
}

// console.log(removeDuplicateNumbers([1, 2, 2, 3, 4, 4]));



//! Problem 6: Sum of All Numbers in an Array
//? Solution:

function sumOfNumbers(numberArray = []) {
  let sum = 0;
  for (const num of numberArray) sum += num;
  return sum;

  // return numberArray.reduce((prev, num) => prev + num, 0);
}

// console.log(sumOfNumbers([1, 2, 3, 4]));



//! Problem 7: Find Even Numbers in an Array
//? Solution:

function findEvenNumbers(numberArray = []) {
  return numberArray.filter((num) => num % 2 === 0);
}

// console.log(findEvenNumbers([1, 2, 3, 4, 5, 6]));



//! Problem 8: Capitalize First Letter of Each Word
//? Solution:

function capitalizeEveryWord(string = '') {
  string = string.toLowerCase();

  const splitted = string.split(' ');
  const capitalizedWordArray = splitted.map((word) => word[0].toUpperCase() + word.slice(1));
  return capitalizedWordArray.join(' ');
}

// console.log(capitalizeEveryWord('hello world'));



//! Problem 9: Find the Factorial of a Number
//? Solution:

function findFactorial(number = 1) {
  let result = 1;

  for (let i = 1; i <= number; i++) {
    result *= i;
  }

  return result;
}

// console.log(findFactorial(5));



//! Problem 10: PingPong Challenge (Record)
//? Solution:

function printPingPong() {
  const limit = 20;

  for (let i = 1; i <= limit; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
      console.log('PingPong');
    } else if (i % 3 === 0) {
      console.log('Ping');
    } else if (i % 5 === 0) {
      console.log('Pong');
    } else {
      console.log(i);
    }
  }
}

// printPingPong();
