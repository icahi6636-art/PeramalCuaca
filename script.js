const apiKey = "79f5079a4e4911c491d874c134d5220f";

function cekCuaca() {
    const city = document.getElementById("inputKota").value;

    if (city === "") {
        alert("Masukkan nama kota dulu ya icah!");
        return;
    }

    // ================================
    // 1️⃣ AMBIL LATITUDE & LONGITUDE
    // ================================
    fetch(`https://api.openweathermap.org/geo/1.0/direct?q=${city}&limit=1&appid=${apiKey}`)
        .then(res => res.json())
        .then(geo => {

            if (!geo || geo.length === 0) {
                alert("Kota tidak ditemukan! Coba nama kota lain.");
                return;
            }

            let lat = geo[0].lat;
            let lon = geo[0].lon;

            console.log("Koordinat:", lat, lon);

            // ================================
            // 2️⃣ CUACA HARI INI
            // ================================
            fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`)
                .then(res => res.json())
                .then(data => {
                    document.getElementById("today").style.display = "block";
                    document.getElementById("today").innerHTML = `
                        <h3>Cuaca Hari Ini di ${data.name}</h3>
                        <p><strong>Suhu:</strong> ${data.main.temp}°C</p>
                        <p><strong>Kelembaban:</strong> ${data.main.humidity}%</p>
                        <p><strong>Cuaca:</strong> ${data.weather[0].description}</p>
                    `;
                });

            // ================================
            // 3️⃣ RAMALAN CUACA 7 HARI
            // ================================
            fetch(`https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`)
                .then(res => res.json())
                .then(result => {

                    let daily = {};

                    // GROUPING PER HARI
                    result.list.forEach(item => {
                        let date = item.dt_txt.split(" ")[0];
                        if (!daily[date]) daily[date] = [];
                        daily[date].push(item);
                    });

                    let html = `
                        <div class="forecast-box">
                        <h3>🔮 Dukun Cuaca 7 Days Kedepan untuk ${city}</h3>
                    `;

                    const hari = ["Minggu","Senin","Selasa","Rabu","Kamis","Jumat","Sabtu"];

                    Object.keys(daily).slice(0, 7).forEach(date => {

                        let items = daily[date];
                        let avgTemp = Math.round(
                            items.reduce((a,b) => a + b.main.temp, 0) / items.length
                        );

                        let weather = items[0].weather[0].description;

                        let d = new Date(date);
                        let namaHari = hari[d.getDay()];

                        html += `
                            <div class="day">
                                <strong>${namaHari} (${date})</strong><br>
                                Suhu rata-rata: ${avgTemp}°C<br>
                                Cuaca: ${weather}
                            </div>
                        `;
                    });

                    html += `</div>`;
                    document.getElementById("forecast").innerHTML = html;

                });
        });
}
