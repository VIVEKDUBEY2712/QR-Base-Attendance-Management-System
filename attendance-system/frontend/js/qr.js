async function generateQR(){

    const res = await fetch('http://localhost:5000/api/qr/generate',{
        method:'POST',
        headers:{'Content-Type':'application/json'},
        body: JSON.stringify({classId:"CSE"})
    });

    const data = await res.json();
    document.getElementById('qrImage').src = data.qr;
}


// SCANNER
const scanner = new Html5Qrcode("reader");

scanner.start(
    { facingMode: "environment" },
    { fps:10, qrbox:250 },
    async (decodedText)=>{

        const data = JSON.parse(decodedText);

        // GPS
        navigator.geolocation.getCurrentPosition(async (pos)=>{

            const {latitude, longitude} = pos.coords;

            // VERIFY GPS
            const gpsRes = await fetch('http://localhost:5000/api/gps/verify',{
                method:'POST',
                headers:{'Content-Type':'application/json'},
                body: JSON.stringify({latitude, longitude})
            });

            const gpsData = await gpsRes.json();

            if(!gpsData.allowed){
                alert("Outside Location ❌");
                return;
            }

            // MARK ATTENDANCE
            const res = await fetch('http://localhost:5000/api/attendance/mark',{
                method:'POST',
                headers:{
                    'Content-Type':'application/json',
                    'Authorization':'Bearer ' + localStorage.getItem('token')
                },
                body: JSON.stringify({
                    studentId: localStorage.getItem('userId'),
                    status:"present",
                    latitude,
                    longitude
                })
            });

            const result = await res.json();

            alert(result.message);
        });
    }
);