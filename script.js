function updateDashboard() {

    let temp = Math.floor(Math.random() * (38 - 24 + 1)) + 24;
    let humidity = Math.floor(Math.random() * (85 - 40 + 1)) + 40;
    let health = Math.floor(Math.random() * (100 - 92 + 1)) + 92;

    let airLevels = ["Good", "Moderate", "Poor"];
    let locations = ["Library Block", "Computer Lab", "Admin Block", "Classroom Block", "Auditorium"];

    let airQuality = airLevels[Math.floor(Math.random() * airLevels.length)];
    let location = locations[Math.floor(Math.random() * locations.length)];
    let currentTime = new Date().toLocaleTimeString();

    document.getElementById("temperature").innerHTML = temp + "°C";
    document.getElementById("humidity").innerHTML = humidity + "%";
    document.getElementById("airQuality").innerHTML = airQuality;
    document.getElementById("location").innerHTML = location;
    document.getElementById("time").innerHTML = currentTime;
    document.getElementById("health").innerHTML = health + "%";

    document.getElementById("tempBar").style.width = temp + "%";
    document.getElementById("humidityBar").style.width = humidity + "%";

    let status = document.getElementById("status");

    if (temp > 34 || airQuality === "Poor") {
        status.innerHTML = "⚠ Warning: Environmental condition needs attention";
        status.style.color = "red";
        document.getElementById("tempStatus").innerHTML = "High";
        document.getElementById("airStatus").innerHTML = "Alert";
    } else {
        status.innerHTML = "✅ All IoT Sensors Active and Working Normally";
        status.style.color = "green";
        document.getElementById("tempStatus").innerHTML = "Normal";
        document.getElementById("airStatus").innerHTML = "Safe";
    }

    if (humidity > 75) {
        document.getElementById("humidityStatus").innerHTML = "High";
    } else {
        document.getElementById("humidityStatus").innerHTML = "Stable";
    }

    let table = document.getElementById("dataLog");
    let row = table.insertRow(0);

    row.insertCell(0).innerHTML = currentTime;
    row.insertCell(1).innerHTML = temp + "°C";
    row.insertCell(2).innerHTML = humidity + "%";
    row.insertCell(3).innerHTML = airQuality;
    row.insertCell(4).innerHTML = location;

    if (table.rows.length > 10) {
        table.deleteRow(10);
    }
}

updateDashboard();
setInterval(updateDashboard, 3000);

function downloadReport(){
    let report = "AWS IoT Smart Campus Monitoring System Report\n";
    report += "---------------------------------------------\n";
    report += "Device ID: SCMS-ESP32-001\n";
    report += "Cloud Platform: AWS IoT Core\n";
    report += "Project By: Aaditya Saini\n";
    report += "Status: Real-time sensor monitoring simulation\n";

    let blob = new Blob([report], { type: "text/plain" });
    let link = document.createElement("a");

    link.href = URL.createObjectURL(blob);
    link.download = "sensor_report.txt";
    link.click();
}