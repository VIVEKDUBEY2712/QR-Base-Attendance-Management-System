function generateQR(){

    const id = Date.now();

    document.getElementById("qr").innerHTML =
    `<img src="https://api.qrserver.com/v1/create-qr-code/?data=${id}">`;
}