function reverseString(str) {
  return str.split("").reverse().join("");
}
// split-->>> "h" "e" "l" "l" "o" 
//reverse -->> "o" "l" "l" "e" "h"
console.log(reverseString("hello"))
