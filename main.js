

const firstNameInput = document.getElementById('firstName').value;
const lastNameInput = document.getElementById('lastName').value;
const emailInput = document.getElementById('signupEmail').value;
const passwordInput = document.getElementById('signupPassword').value;
const confirmPasswordInput = document.getElementById('confirmPassword').value;



const users = [
    {
        firstName: "Ahmad",
        lastName: "Aliyev",
        email: "ahmad@email.com",
        password: "123456"
    },
    {
        firstName: "Madina",
        lastName: "Karimova",
        email: "madina@email.com",
        password: "password"
    },
    {
        firstName: "Bobur",
        lastName: "Rahimov",
        email: "bobur@email.com",
        password: "qwerty"
    }
];

function validateEmail(email) {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailPattern.test(email);
}

function validateName(name) {
    return name.length >= 2 && /^[a-zA-Z\s]+$/.test(name);
}

function validatePassword(password) {
    return password.length >= 6;
}

document.getElementById('firstName').addEventListener('input', function() {
    const firstName = this.value;
    const errorDiv = document.getElementById('firstNameError');

    if (!validateName(firstName)) {
        this.classList.add('error');
        errorDiv.textContent = 'Ism kamida 2 ta harf bo\'lishi kerak';
        errorDiv.style.display = 'block';
    } else {
        this.classList.remove('error');
        errorDiv.style.display = 'none';
    }
});



document.getElementById('lastName').addEventListener('input', function() {
    const lastName = this.value;
    const errorDiv = document.getElementById('lastNameError');

    if (!validateName(lastName)) {
        this.classList.add('error');
        errorDiv.textContent = 'Familya kamida 2 ta harf bo\'lishi kerak';
        errorDiv.style.display = 'block';
    } else {
        this.classList.remove('error');
        errorDiv.style.display = 'none';
    }
});

document.getElementById('signupEmail').addEventListener('input', function() {
    const email = this.value;
    const errorDiv = document.getElementById('emailError');

    if (!validateEmail(email)) {
        this.classList.add('error');
        errorDiv.textContent = 'Tugri email kiriting';
        errorDiv.style.display = 'block';
    } else {
        this.classList.remove('error');
        errorDiv.style.display = 'none';
    }
});



document.getElementById('signupForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const firstName = document.getElementById('firstName').value;
    const lastName = document.getElementById('lastName').value;
    const email = document.getElementById('signupEmail').value;
    const password = document.getElementById('signupPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;

    // 1. Validationlarni tekshirish
    if(!validateName(firstName)){
        alert(`Ismni tugri kiriting`)
        return
    }

    if(!validateName(lastName)){
        alert(`familya tugri kiriting`);
        return
    }

    if(!validateEmail(email)) {
        alert(`Emailni tugri kiriting`);
        return
    }
    if(!validatePassword(password)){
        alert(`Passwordni tugri kiriting`);
        return

    }
    if(!validatePassword(confirmPassword)){
        alert(`Parollar mos emas`);
        return
    }


    // 2. Email mavjudligini tekshirish
    const tekshirish = users.some(user => user.email.toLowerCase() == email.toLowerCase())
    if(tekshirish) {
        console.log(`Bu email rutxatdan utgan`)
    }

    // 3. Users arrayga qo'shish
    const user ={
        firstName: firstName,
        lastName: lastName,
        email: email,
        password: password
    }
    users.push(user)
    // 4. Success xabarini ko'rsatish
    alert(`Ruyxatdan utish mufaqiyyatli yakunlandi`)
});


document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;

    // 1. Users arraydan foydalanuvchini topish
    const user = users.find(user => user.email == email)
    // 2. Parolni tekshirish
    if(users.password == password){
        alert(`Parol notugri`)
        return
    }
    // 3. Success/Error xabarini ko'rsatish
});