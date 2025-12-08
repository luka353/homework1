function workingOnPromise(str) {
  const promise = new Promise((resolve, reject) => {
    setTimeout(() => {
      if (str.length > 5) {
        resolve(`Resolved: "${str}" სიგრძე მეტია 5-ზე`);
      } else {
        reject(`Rejected: "${str}" სიგრძე ნაკლებია ან ტოლია 5-ის`);
      }
    }, 1000);
  });

  promise
    .then(result => console.log(result))
    .catch(error => console.log(error));
}

workingOnPromise("idk");
workingOnPromise("example");
workingOnPromise("burger");
