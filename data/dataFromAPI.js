import { writeData } from "../service/file.service.js"

export async function getData(){
const res = await fetch("https://server-for-test-week-13.onrender.com/api/race")
if (res.ok){
    const data = await res.json()
    return await writeData(data)
}
else console.error(res.status)
}

getData()