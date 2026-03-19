async function loadChart(){

    const res = await fetch("http://localhost:5000/api/admin/analytics");
    const data = await res.json();

    new Chart(document.getElementById("chart"), {
        type: "bar",
        data: {
            labels: ["Present","Absent","Leave"],
            datasets: [{
                data: [data.present, data.absent, data.leave]
            }]
        }
    });
}

loadChart();