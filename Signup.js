let form = document.getElementById("form")

form.addEventListener("submit", (e) => {
    e.preventDefault()
    let Usernameval = document.getElementById("Username").value;
    let emailval = document.getElementById("email").value;
    let passwordval = document.getElementById("password").value;
    let arr = JSON.parse(localStorage.getItem("array")) || []
    let exists = arr.some(user => user.email === emailval);
    if (exists) {
        alert("User already exists");
        return;
    }
    arr.push({ Username: Usernameval, email: emailval, password: passwordval, Username: Usernameval })
    localStorage.setItem("array", JSON.stringify(arr))
    alert("Signup successfully")
    form.reset();
    window.location.href = "Login.html";
});