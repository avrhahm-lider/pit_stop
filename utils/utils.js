import { readData } from "../service/file.service"
export async function NextCar() {
  try {
    const data = await readData()
    for (let i = data.cars.length; i >= 0; i--){
        if (cars[i]["status"] === "waiting")
            return cars[i]

    }
    return 
  } catch (e) {console.error(e)}
}