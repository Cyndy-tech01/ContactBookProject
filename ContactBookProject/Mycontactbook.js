let contactBook = [];

function addContact(name, phone, email) {
    let newContact = { name: name, phone: phone, email: email };
    contactBook.push(newContact);
}

function searchContact(name) {
    return contactBook.find(contact => contact.name === name);
}

function listContacts() {
    contactBook.sort((a, b) => a.name.localeCompare(b.name));
    contactBook.forEach(contact => {
        console.log(`Name: ${contact.name}, Phone: ${contact.phone}, Email: ${contact.email}`);
    });
}

// Adding 5 contacts
addContact("Zoe Ezeh", "09023456897", "zoe34@gmail.com");
addContact("Alice James", "555-0190", "alice@gmail.com");
addContact("Charlie Best", "07061011343", "charlesbest8@gmail.com");
addContact("Cyndy Best", "09018880584", "best.cynthia01@gmail.com");
addContact("David Praise", "09054678931", "david10@gmail.com");

// Demonstrating functions
console.log("--- Contact List (Alphabetical) ---");
listContacts();

console.log("\n--- Searching for Charlie ---");
let result = searchContact("Charlie Best");
console.log(result);