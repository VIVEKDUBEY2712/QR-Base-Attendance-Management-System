const role = localStorage.getItem('role');

let menu = "";

if(role === 'admin'){
    menu = `
    <a href="#">Manage Users</a>
    <a href="#">Reports</a>
    `;
}
else if(role === 'faculty'){
    menu = `
    <a href="qr.html">Generate QR</a>
    `;
}
else{
    menu = `
    <a href="#">My Attendance</a>
    `;
}

document.getElementById('menu').innerHTML = menu;