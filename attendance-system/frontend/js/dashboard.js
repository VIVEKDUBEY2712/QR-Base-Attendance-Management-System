async function loadDashboard(){

    const role = localStorage.getItem('role');
    document.getElementById('roleTitle').innerText = role.toUpperCase();

    const res = await fetch('http://localhost:5000/api/analytics/stats',{
        headers:{
            'Authorization': 'Bearer ' + localStorage.getItem('token')
        }
    });

    const d = await res.json();

    document.getElementById('total').innerText = d.total;
    document.getElementById('present').innerText = d.present;
    document.getElementById('absent').innerText = d.absent;
    document.getElementById('leave').innerText = d.leave;

    new Chart(document.getElementById('chart'),{
        type:'doughnut',
        data:{
            labels:['Present','Absent','Leave'],
            datasets:[{
                data:[d.present,d.absent,d.leave]
            }]
        }
    });
}

function logout(){
    localStorage.clear();
    window.location = "index.html";
}

function toggleTheme(){
    document.body.classList.toggle('light');
}

async function filterData(){
    const date = document.getElementById('dateFilter').value;

    const res = await fetch(`http://localhost:5000/api/attendance/all?date=${date}`,{
        headers:{
            'Authorization':'Bearer ' + localStorage.getItem('token')
        }
    });

    const data = await res.json();
    console.log(data);
}