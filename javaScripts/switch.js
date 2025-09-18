let testScore = 32;
let letterScore;

switch(true){
    case testScore >= 90:
        letterScore = "A";
        break;
    case testScore >= 80:
        letterScore = "B";
        break;
    case testScore >= 70:
        letterScore = "C";
        break;
    case testScore >= 60:
        letterScore = "D";
        break;
    default:
        letterScore = "F";
}

console.log(letterScore);