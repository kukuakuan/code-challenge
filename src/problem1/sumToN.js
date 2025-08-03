function addStrings(num1, num2) {
  let result = "";
  let carry = 0;
  let i = num1.length - 1;
  let j = num2.length - 1;

  while (i >= 0 || j >= 0 || carry > 0) {
    const digit1 = i >= 0 ? parseInt(num1[i]) : 0;
    const digit2 = j >= 0 ? parseInt(num2[j]) : 0;

    const sum = digit1 + digit2 + carry;
    result = (sum % 10) + result;
    carry = Math.floor(sum / 10);

    i--;
    j--;
  }

  return result;
}

function multiplyByDigit(num, digit) {
  if (digit === 0) return "0";
  if (digit === 1) return num;

  let result = "";
  let carry = 0;

  for (let i = num.length - 1; i >= 0; i--) {
    const product = parseInt(num[i]) * digit + carry;
    result = (product % 10) + result;
    carry = Math.floor(product / 10);
  }

  if (carry > 0) {
    result = carry + result;
  }

  return result;
}

function multiplyStrings(num1, num2) {
  if (num1 === "0" || num2 === "0") return "0";
  if (num1 === "1") return num2;
  if (num2 === "1") return num1;

  let result = "0";

  for (let i = num2.length - 1; i >= 0; i--) {
    const digit = parseInt(num2[i]);
    const partialProduct = multiplyByDigit(num1, digit);

    const zeros = "0".repeat(num2.length - 1 - i);
    const positionedProduct = partialProduct + zeros;

    result = addStrings(result, positionedProduct);
  }

  return result;
}

function divideBy2(num) {
  let result = "";
  let remainder = 0;

  for (let i = 0; i < num.length; i++) {
    const digit = parseInt(num[i]);
    const current = remainder * 10 + digit;
    result += Math.floor(current / 2);
    remainder = current % 2;
  }

  result = result.replace(/^0+/, "") || "0";
  return result;
}

function addOne(num) {
  return addStrings(num, "1");
}

function compareStrings(num1, num2) {
  if (num1.length !== num2.length) {
    return num1.length - num2.length;
  }
  return num1.localeCompare(num2);
}
var sum_to_n_a = function (n) {
  // your code here
  if (n < 0) {
    return -sum_to_n_a(-n);
  }

  if (n > Number.MAX_SAFE_INTEGER / 2 || n > 1000000000) {
    const bigN = BigInt(n);
    return (bigN * (bigN + 1n)) / 2n;
  }

  return (n * (n + 1)) / 2;
};

var sum_to_n_b = function (n) {
  // your code here
  if (n < 0) {
    return -sum_to_n_b(-n);
  }

  if (n <= 1) return n;

  const nStr = n.toString();

  //   if (n > 1000000000) {
  //     const res = BigInt(n) + BigInt(sum_to_n_a(n - 1));
  //     return res;
  //   }

  //   const res = n + sum_to_n_a(n - 1);
  //   return res;
  let sum = "0";
  let current = "1";

  while (compareStrings(current, nStr) <= 0) {
    sum = addStrings(sum, current);
    current = addOne(current);
  }

  return sum;
};

var sum_to_n_c = function (n) {
  // your code here
  if (n < 0) {
    return -sum_to_n_c(-n);
  }

  if (n <= 1) return n;

  function recursiveSum(num) {
    let result = 0;
    let stack = [num];

    while (stack.length > 0) {
      let current = stack.pop();

      if (current <= 1) {
        result += current;
      } else {
        result += current;
        stack.push(current - 1);
      }
    }

    return result;
  }

  return recursiveSum(n);
};

console.log(sum_to_n_a(100000000000000));
console.log(sum_to_n_b(100000000));
console.log(sum_to_n_c(1000000000));
