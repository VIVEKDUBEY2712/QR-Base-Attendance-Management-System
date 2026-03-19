async function signup(){

    const data = {
        name: name.value,
        email: email.value,
        phone: phone.value,
        password: password.value,
        role: role.value
    };

    const res = await fetch("http://localhost:5000/api/auth/signup", {
        method:"POST",
        headers:{"Content-Type":"application/json"},
        body: JSON.stringify(data)
    });

    const result = await res.json();

    alert(result.msg || "Done");
}