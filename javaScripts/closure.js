// closure = A function defind inside of another function.
//           The inner function has access to the variable
//           and scope of the outer function.
//           Allow for private variable and state maintenance
//           used frequenly in JS frameworks: React, Vue, Angular

function createGame(){
    let score = 0;

    function increaseScore(point){
        score += point;
        console.log(`+${point}pts`);
    }

    function decreaseScore(point){
        score -= point;
        console.log(`-${point}pts`);
    }

    function getScore(){
        return score;
    }
    
    return {increaseScore, decreaseScore, getScore};
}

const game = createGame();

game.increaseScore(10);
game.increaseScore(5);
game.decreaseScore(3);

console.log(`The final score: ${game.getScore()}pts`);