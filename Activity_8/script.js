const contactForm = document.getElementById('contact-form');
const contactsList = document.getElementById('contacts');
const addContactBtn = document.getElementById('add-contact');
let contacts = JSON.parse(localStorage.getItem('contacts')) || [];
let editIndex = -1;

window.onload = displayContacts;

// Add contact event
addContactBtn.addEventListener('click', addOrEditContact);

// Function to add or edit a contact
function addOrEditContact() {
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;

    if (name === '' || email === '' || phone === '') {
        alert('All fields are required!');
        return;
    }

    if (editIndex === -1) {
        contacts.push({ name, email, phone });
    } else {
        contacts[editIndex] = { name, email, phone };
        editIndex = -1;
    }

    updateLocalStorage();
    displayContacts();
    resetForm();
}

// Function to display contacts
function displayContacts() {
    contactsList.innerHTML = '';

    contacts.forEach((contact, index) => {
        const li = document.createElement('li');
        li.innerHTML = `
            ${contact.name} - ${contact.email} - ${contact.phone}
            <button onclick="editContact(${index})">Edit</button>
            <button onclick="deleteContact(${index})">Delete</button>
        `;
        contactsList.appendChild(li);
    });
}

// Function to delete a contact
function deleteContact(index) {
    contacts.splice(index, 1);
    updateLocalStorage();
    displayContacts();
}

// Function to edit a contact
function editContact(index) {
    document.getElementById('name').value = contacts[index].name;
    document.getElementById('email').value = contacts[index].email;
    document.getElementById('phone').value = contacts[index].phone;
    editIndex = index;
}

// Function to reset form
function resetForm() {
    document.getElementById('name').value = '';
    document.getElementById('email').value = '';
    document.getElementById('phone').value = '';
}

// Function to update local storage
function updateLocalStorage() {
    localStorage.setItem('contacts', JSON.stringify(contacts));
}
