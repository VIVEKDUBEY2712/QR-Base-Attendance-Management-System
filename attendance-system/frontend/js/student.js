function mark(){

    navigator.geolocation.getCurrentPosition(pos => {

        fetch("http://localhost:5000/api/attendance/mark", {
            method:"POST",
            headers:{"Content-Type":"application/json"},
            body: JSON.stringify({
                lat: pos.coords.latitude,
                lon: pos.coords.longitude
            })
        });

        alert("Attendance sent");
    });
}