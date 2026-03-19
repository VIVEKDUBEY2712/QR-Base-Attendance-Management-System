function openLogin() {
    document.getElementById("popup").style.display = "block";
}

async function login() {

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    const res = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: {"Content-Type":"application/json"},
        body: JSON.stringify({email, password})
    });

    const data = await res.json();

    if(data.success){
        localStorage.setItem("token", data.token);

        if(data.role === "admin"){
            window.location = "admin.html";
        } else if(data.role === "faculty"){
            window.location = "faculty.html";
        } else {
            window.location = "student.html";
        }
    } else {
        alert("Login failed");
    }
}