import { NextCar } from "../utils/utils.js";
import { readData } from "./file.service.js";


export async function getRaceName() {
  try {
    const data = await readData()
    return data.raceName
  } catch (e) {console.error(e)}
}

export async function getTotalLap() {
  try {
    const data = await readData()
    return data.totalLaps
  } catch (e) {console.error(e)}
}

export async function getCrrentLap() {
  try {
    const data = await readData()
    return data.currentLap
  } catch (e) {console.error(e)}
}

export async function getTotalCars() {
  try {
    const data = await readData()
    return data.cars.length
  } catch (e) {console.error(e)}
}

export async function getCoplited() {
  try {
    const data = await readData()
    return data.cars.filter(val => val["status"] === "done").length
  } catch (e) {console.error(e)}
}



export async function getWaiting() {
  try {
    const data = await readData()
    let format = ""
    for (let car of data.cars){
        if (car["status"] === "waiting")
        format += `- Car ##${car.carNumber} | Driver: ${car.driverName}` + "\n"
    }
    return format
  } catch (e) {console.error(e)}
}


export async function getNextCar() {
  try {
    const data = await readData()
    const car = await NextCar()
        if (car)
            return `>> Car #${car.carNumber} | Driver: ${car.driverName}` + "\n"
    return 
  } catch (e) {console.error(e)}
}

export async function getRadio() {
  try {
    const data = await readData()
        const car = await NextCar()
        if (car)
            return `Radio message to car #${car.carNumber} "Box box box, ${car.driverName} pit this lap!" ` + "\n"
    return 
  } catch (e) {console.error(e)}
}
export async function getCarByNumber(number) {
  try {
    const data = await readData()
    const car = data.cars.find(val => val.carNumber === number)
    if (car)
        return `Found car #${car.carNumber}| Driver: ${car.driverName}| Status ${car.status}`
    else return `Error: No car found with number #${number} in the current race.`
  } catch (e) {console.error(e)}
}





