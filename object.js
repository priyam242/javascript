let subscription = {
    id: 1,
    name: "Priyam Prajapati",
    mobile_no: "1234567890",
    price: 1000,
    is_active: false
}


console.log(subscription)
console.log(subscription.name)
console.log("Mobile No = ", subscription.mobile_no)
subscription.city = "Ahmendabad"
console.log(subscription)
console.log(subscription.city)

let {name , price} = subscription;
console.log(`${name} ne ${price} wala plan liya hai`);

let student = {
    std_name: "Priyam Prajapati",
    age: 22,    
    address: {
        city: "Ahmendabad",
        state: "Gujarat"
    }
}


console.log(student)
console.log(student.std_name)
let {std_name , age } = student;
console.log(`${std_name} is ${age} years old`);
