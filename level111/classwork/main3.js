import { square } from "./file1.js";
import { isEven } from "./file2.js";

const squared = square(5);
const result = isEven(squared);
console.log(result);