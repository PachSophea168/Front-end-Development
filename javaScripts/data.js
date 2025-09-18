// date object = objects that contain value that represent dates and times
//               these date objects can be changed and formatted

const date = new Date();

date.getFullYear(2025);
date.getMonth(7);
date.getDate(28);
date.getHours(2);
date.getMinutes(18);
date.getDay(0);

console.log();

const date1 = new Date("2023-12-31");
const date2 = new Date("2023-12-30");

if(date1 > date2){
    console.log("HAPPY NEW YEAER!");
}
