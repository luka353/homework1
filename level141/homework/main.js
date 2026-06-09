import { readFile } from "fs/promises";

async function readTextFile() {
  const data = await readFile("text.txt", "utf8");
  console.log(data);
}

readTextFile();