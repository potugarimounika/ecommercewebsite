let form = document.getElementById("form")

form.addEventListener("submit", (e) => {
    e.preventDefault()
    let Usernameval = document.getElementById("Username").value;
    let emailval = document.getElementById("email").value;
    let passwordval = document.getElementById("password").value;
    let arr = JSON.parse(localStorage.getItem("array")) || [];
    let a = arr.find(val => val.email == emailval && val.password == passwordval && val.Username == Usernameval)
    console.log(a)
    if (a) {
        alert(" login successful")
        localStorage.setItem("Username", Usernameval);
        form.reset()
        window.location.href = "homepage.html"
    } else {
        alert("Invalid credentials");
    }
});

window.onload = () => {
    const form = document.getElementById("form");

    // temporary readonly trick
    document.getElementById("Username").setAttribute("readonly", true);
    document.getElementById("email").setAttribute("readonly", true);
    document.getElementById("password").setAttribute("readonly", true);

    form.reset();

    setTimeout(() => {
        document.getElementById("Username").removeAttribute("readonly");
        document.getElementById("email").removeAttribute("readonly");
        document.getElementById("password").removeAttribute("readonly");
    }, 300);
};