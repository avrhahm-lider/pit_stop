import { getData } from './data/dataFromAPI.js';
import * as service from './service/pitStop.service.js'

async function main() {
    await getData()
    console.log(`Pit Stop Queue - Race Team Management System
Race engineer: "Let's check the current queue status on the pit wall."`);
    console.log("Loading queue data...");
    console.log(`
========== PIT STOP QUEUE ==========
Race: ${await service.getRaceName()}
Lap: ${await service.getCrrentLap()} / ${await service.getTotalLap()}
Total cars in race: ${await service.getTotalCars()}
Pit stops completed: ${await service.getCoplited()}

Cars waiting for pit stop:
${await service.getWaiting()}
Next car to enter the pit:
${await service.getNextCar()}
=====================================
        `);
    
    console.log(await service.getCarByNumber(44));
    console.log(await service.getCarByNumber(99));
    console.log();
    console.log("Process completed successfully. The pit wall is up to date.");
    

    

}
main()