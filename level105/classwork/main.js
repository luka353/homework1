function hasOwn(obj, key) {
  return Object.prototype.hasOwnProperty.call(obj, key);
}

const a = { x: 1, y: 2 };
const b = Object.create({ z: 3 });
b.w = 4;
const c = { name: "luka", age: 15 };

console.log(hasOwn(a, "x"));
console.log(hasOwn(b, "z"));
console.log(hasOwn(b, "w"));
console.log(hasOwn(c, "age"));