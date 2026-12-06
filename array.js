let customers = [
  { name: "John Doe", age: 30, email: "john.doe@example.com", plan: "ultra" , paid: true , amount :15000},
  { name: "Jane Smith", age: 25, email: "jane.smith@example.com", plan: "Basic" , paid: false, amount: 500 },
  { name: "Bob Johnson", age: 35, email: "bob.johnson@example.com", plan: "pro" , paid: true, amount: 1000 },
  { name: "Alice Williams", age: 28, email: "alice.williams@example.com", plan: "ultra" , paid: false, amount: 15000 }
];

// 1. FILTER: सिर्फ वो ऑर्डर्स निकालो जिनका पैसा आ चुका है (paid === true) 

let paidCustomers = customers.filter((item)=> item.plan === "ultra");
console.log(paidCustomers);

// 2. MAP: सारे कस्टमर्स के सिर्फ नामों की लिस्ट निकालो

let customerNames = customers.map((item)=> item.name);
console.log(customerNames);

// 3. REDUCE: सिर्फ Paid ऑर्डर्स की कुल कमाई (Total Revenue) जोड़ो!
// यहाँ sum की शुरुआत 0 से होती है, और हर बार item.amount उसमें जुड़ता जाता है:
const totalRevenue = paidCustomers.reduce((sum, item) => sum + item.amount, 0);
console.log("Total Paid Revenue: ₹" + totalRevenue); // ₹30000