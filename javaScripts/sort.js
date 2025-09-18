// sort() = method used to sort elements of an array in place.
//          Sorts elements as strings in lexicographic order, not alphabetical
//          lexicographic = (alphabet + numbers + symbols) as string

const numbers = [1,4,3,5,8,2,7,9,10,6];

numbers.sort((a, b) => b - a);

console.log(numbers);

const people = [{name: "Sophea", age: 19, gpa: 3.0},
                {name: "Nimol", age: 18, gpa: 4.0},
                {name: "Sopheak", age: 21, gpa: 2.0},
                {name: "Sophat", age: 22, gpa: 1.5},
];

// people.sort((a, b) => b.gpa - a.gpa);
// localCompare used to sort with string
people.sort((a, b) => a.name.localeCompare(b.name));  

console.log(people);

const cards = ['A', 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 'J', 'Q', 'K'];

shuffle(cards);

console.log(cards);

function shuffle(array){
    for(let i = array.length - 1; i > 0; i--){
        const random = Math.floor(Math.random() * (i + 1));

        [array[i], array[random]] = [array[random], array[i]]
    }
}