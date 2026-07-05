
import fs from "fs/promises";
export async function writeData(data) {
  try {
    fs.writeFile("../data/pitStop.json", JSON.stringify(data), "utf-8")
      .then()
      .catch((e) => console.error(e));
  } catch (e) {
    console.error(e);
  }
}

export async function readData() {
  try {
    return fs.readFile("../data/pitStop.json", "utf-8")
    .then((data) => JSON.parse(data))
    .catch((e) => console.error(e))
  } catch (e) {
    return console.error(e);
  }
}


