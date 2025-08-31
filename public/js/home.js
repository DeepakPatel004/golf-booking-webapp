

const darkness = document.querySelector("#background");

const hero_content = document.querySelector(".hero-content");
let MaxScrollY;

window.addEventListener('load', () => {
    window.scrollTo(0, 0);
     MaxScrollY = document.documentElement.scrollHeight - window.innerHeight;
     history.scrollRestoration = 'manual';
 }
)


window.addEventListener("scroll", () => {
    
    darkness.style.opacity = scrollY/MaxScrollY;
    if(((scrollY) / MaxScrollY)*100 - 10 < 10){
    hero_content.style.transform = `translateX(${((scrollY) / MaxScrollY)*100 - 10}%)`;}
})

const cursor = document.querySelector("#cursor");
window.addEventListener("mousemove", (evt) => {
    cursor.style.top = `${evt.clientY}px`
    cursor.style.left = `${evt.clientX}px`
})


const form_container = document.querySelector(".call-form-container");

const form = document.querySelector("#call-form");
const greet = document.querySelector(".thank-you-container");

const nameInput = document.getElementById('name');
const phoneInput = document.getElementById('phone');
const nameError = document.getElementById('name-error');
const phoneError = document.getElementById('phone-error');


if (localStorage.getItem("uuid")) {
    form_container.style.display = "none";
    greet.style.display = "block"

}

form.addEventListener("submit", async (evt) => {
    evt.preventDefault();

    let isValidForm = true;

    const nameRegex =  /^[a-zA-Z\s'-]{4,}$/;
    const phoneRegex = /^\d{10}$/;

    let isNameValid = nameRegex.test(nameInput.value);
    
    //valid name with regex
    if(nameInput.value.trim()===''){
        nameError.textContent = "Name is required";
        isNameValid = false;
        nameInput.classList.add("invalid");
    }
    else if(!isNameValid){
        nameError.textContent ="Name must be at least 4 letters and contain no numbers."
        nameInput.classList.add("invalid");
    }
    else{
        nameError.textContent = "";
        nameInput.classList.remove("invalid");

    }

    //valid phone number with regex

    let isPhoneValid = phoneRegex.test(phoneInput.value);

    if(phoneInput.value.trim() ===''){
        phoneError.textContent = "Phone Number is required";
        isPhoneValid = false;
        phoneInput.classList.add("invalid");

    }

    else if(!isPhoneValid){
        phoneError.textContent = "Please enter a valid 10-digit phone number.";
        phoneInput.classList.add("invalid");
    }

    else{
        phoneError.textContent = "";
        phoneError.classList.remove("invalid");
    }

    if(isPhoneValid && isNameValid){
    const formdata = new FormData(form);
    const data = Object.fromEntries(formdata.entries());

     try{const response = await fetch('/req/success' , {
        method : 'POST',
        headers :{
            'Content-Type' : 'application/json'
        },

        body : JSON.stringify(data)
        
    })

    if(response.ok){
        window.location.href = response.url;
       
    }
    else { if(response.status===409){
        const errorData = await response.json();
        phoneError.textContent = errorData.message;
        phoneInput.classList.add('invalid')
    }

    else{
        alert("Server responded with an error.");
    }}}

    catch(error){
        console.dir(error);
        alert("An error occurred. Please try again.");
    }}

})

