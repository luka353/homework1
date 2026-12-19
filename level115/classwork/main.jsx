const randomValue = Math.random();
const randomValue2 = Math.random();

const list = (
  <ul>
    {randomValue > 0.5 && <li>idk</li>}
    <li>{randomValue2 > 0.5 ? "hello" : "goodbye"}</li>
  </ul>
);