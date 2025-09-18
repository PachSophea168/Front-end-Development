// class = (ES6 feature) provides a more structured and cleaner way to
//          work with objects compared to taditional constructor functions
//          ex. static keyword, encapsulation, inheritance

class Product{
    constructor(model, year, price){
        this.model = model;
        this.year = year;
        this.price = price;
    }

    displayProduct(){
        console.log(`Model: ${this.model}`);
        console.log(`Year: ${this.year}`);
        console.log(`Price: $${this.price.toFixed(2)}`);
    }

    calculateProduct(saleTax){
        return this.price + (this.price * saleTax);
    }
}

const product1 = new Product("Lambogini", "2025", 80000);
const product2 = new Product("Supra M4", "2024", 100000);
const product3 = new Product("Ferrari", "2026", 70000);

const saleTax = 0.07;

product3.displayProduct();

const total = product3.calculateProduct(saleTax);
console.log(`Total price (with tax): $${total.toFixed(2)}`);