student={
    name:"Ali",
    age:19,
    major:"computerApplication",
    grade:"A",
}
    console.log(student.name);
    console.log(student.age);
    console.log(student.major);
    console.log(student.grade);

// 2
 car={
    brand:"Toyota",
    Model:"corolla",
    color:"Blue",
    Year:2023
 }   
 console.log(car.brand)
 console.log(car.Model)

// 3
 Book={
    Title:"The great gatsby",
    author:"F.scott fitzgerald",
    author:"ficton",
    pages:180,
 }
 console.log(Book["Title"]);
 console.log(Book["author"]);
// 4
 student={
    name:"Ali",
    age:20,
    major:"computerApplication",
    grade:"B"
 }
 student.age=21;
 student.grade="B";
 console.log(student)
// 5
 customer={
    name:"Hodan",
    phone:"0612345678",
    city:"Mogaishu",
 }
 customer["city"]="Hargesia",
    console.log(customer);
// 6
student={
    name:"Amina",
    major:"Data science",
}
    student.nationality="somalia";
    student["phone number"]="0615555555";
    console.log(student)
// 7
student={
    name:"ahmed",
    age:22,
    major:"information Technology",


greet:function() {
    console.log("Hi,my name is "  + this.name );
    }
};
student.greet();

bankAccount={
    holderName:"Mohamed",
    balance:2500,

showBalance:function() {
    console.log("HolderName" + this.holderName);
    console.log("currentBalance" + this.balance);

  }

};
bankAccount.showBalance();

product={
    name:"Laptop",
    price:750,
    quantity:10,

calculateTotal: function() {
        return this.price * this.quantity;
    }
};
console.log(product.calculateTotal());

// 10
let employee = {
    name: "Fatima",
    position: "Developer",
    department: "IT",
    salary: 900
};

for (let key in employee) {
    console.log(key + ": " + employee[key]);
}

// 11
let student = {
    name: "Hassan",
    age: 21,
    major: "Computer Science",
    grade: "A"
};

console.log(Object.keys(student));

// 12
 student = {
    name: "Maryan",
    age: 20,
    major: "Data Science",
    grade: "B"
};

console.log(Object.values(student));

// 13
let product = {
    name: "Phone",
    price: 350,
    category: "Electronics",
    stock: 20
};

console.log(Object.entries(product));

// 14
// let student = {
//     name: "Ahmed",
//     age: 21,
//     major: "Computer Science",
//     courses: ["JavaScript", "Python", "SQL"]
// };

// console.log(student.name);
// console.log(student.courses);

// 15
// let employee = {
//     name: "Hodan",
//     position: "Data Analyst",
//     skills: ["Python", "SQL", "Excel", "Power BI"]
// };

// console.log(employee.name);
// console.log(employee.skills);

// 16
let restaurant = {
    name: "Hodan Restaurant",
    location: "Mogadishu",
    menu: ["Rice", "Pasta", "Chicken", "Fish"]
};

console.log(restaurant.name);
console.log(restaurant.menu[0]);
console.log(restaurant.menu[3]);

// 17
// let student = {
//     name: "Amina",
//     courses: ["Statistics", "Python", "Machine Learning", "Database"]
// };

// student.courses.push("NLP");
// student.courses[3] = "SQL";

// console.log(student);

// 18
// let student = {
//     name: "Abdullahi",
//     address: {
//         city: "Mogadishu",
//         district: "Hodan",
//         street: "Makaar"
//     }
// };

// console.log(student.name);
// console.log(student.address.city);

// 19
let customer = {
    name: "Khadra",
    account: {
        accountNumber: "ACC5001",
        accountType: "Savings",
        balance: 3200
    }
};

console.log(customer.name);
console.log(customer.account.balance);

// 20
// let employee = {
//     name: "Hassan",
//     position: "IT Manager",
//     contact: {
//         phone: "0611122334",
//         email: "hassan@company.com"
//     }
// };

// employee.contact.phone = "0615566778";

// console.log(employee.contact);

// 21
// let student = {
//     name: "Mohamed",
//     studentId: "S001",
//     courses: ["JavaScript", "Database", "Networking"],
//     address: {
//         city: "Mogadishu",
//         district: "Wadajir"
//     }
// };

// console.log(student.name);
// console.log(student.courses[1]);
// console.log(student.address.city);

// 22
// let product = {
//     name: "Laptop",
//     price: 900,
//     features: ["8GB RAM", "256GB SSD", "Core i5"],
//     supplier: {
//         name: "SomTech",
//         country: "Somalia"
//     }
// };

// console.log(product.name);
// console.log(product.features);
// console.log(product.supplier.name);

// 23
function Student(name, age, major) {
    this.name = name;
    this.age = age;
    this.major = major;
}

let student1 = new Student("Ali", 20, "Computer Science");

let student2 = new Student("Amina", 22, "Data Science");

console.log(student1);
console.log(student2);

// 24
class Car {
    constructor(brand, year) {
        this.brand = brand;
        this.year = year;
    }

    showInfo() {
        console.log(this.brand + " " + this.year);
    }
}

let car1 = new Car("Toyota", 2022);
let car2 = new Car("BMW", 2024);

car1.showInfo();
car2.showInfo();

// 25
// let jsonData = '{"name":"Ahmed","age":21,"major":"Computer Science","courses":["JavaScript","Python","SQL"]}';

// let student = JSON.parse(jsonData);

// console.log(student.name);
// console.log(student.courses);

// student.university = "Jamhuriya University";

// let updatedJSON = JSON.stringify(student);

// console.log(updatedJSON);