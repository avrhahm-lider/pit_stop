import { readData } from "../service/file.service.js"
export async function NextCar() {
  try {
    const data = await readData()
    for (let i = data.cars.length - 1; i > 0; i--){        
        if (data.cars[i]["status"] === "waiting")
            return data.cars[i]

    }
    return 
  } catch (e) {console.error(e)}
}