function checkString(str) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (str.length % 2 === 0) {
        resolve(str);
      } else {
        reject(str);
      }
    }, 2000);
  });
}

const promises = [
  checkString("hello"),
  checkString("world"),
  checkString("js")
];

Promise.all(promises)
  .then(results => {
    console.log("Resolved:", results);
  })
  .catch(error => {
    console.log("Rejected:", error);
  });