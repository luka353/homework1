import { firstName, lastName } from './first.js';
import { fetchAndLog } from './second.js';


console.log(firstName);
console.log(lastName);


await fetchAndLog('https://jsonplaceholder.typicode.com/todos/1');