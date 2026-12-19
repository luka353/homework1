function randomPromise() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const num = Math.random();
      if (num > 0.5) {
        resolve(`Resolve: ${num}`);
      } else {
        reject(`Reject: ${num}`);
      }
    }, 1000);
  });
}

randomPromise()
  .then(result => console.log(result))
  .catch(error => console.log(error));
