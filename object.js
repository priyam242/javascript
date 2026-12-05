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