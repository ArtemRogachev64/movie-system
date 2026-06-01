const API = "http://localhost:5000";

/* ==========================
   АВТОРИЗАЦИЯ
========================== */

async function login() {

    const username =
        document.getElementById("username").value;

    const password =
        document.getElementById("password").value;

    const response = await fetch(
        `${API}/auth/login`,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                username,
                password
            })
        }
    );

    const data = await response.json();

    if (data.success) {

        localStorage.setItem(
            "role",
            data.role
        );

        localStorage.setItem(
            "username",
            data.username
        );

        window.location.href =
            "index.html";

    } else {

        document.getElementById(
            "message"
        ).innerText =
            data.message;
    }
}

function logout() {

    localStorage.clear();

    window.location.href =
        "login.html";
}

/* ==========================
   ЗАГРУЗКА СТРАНИЦЫ
========================== */

if (
    window.location.pathname.includes(
        "index.html"
    )
) {

    const role =
        localStorage.getItem("role");

    if (!role) {

        window.location.href =
            "login.html";
    }

    document.addEventListener(
        "DOMContentLoaded",
        () => {

            document.getElementById(
                "currentRole"
            ).innerText =
                "Роль: " + role;

            loadMovies();

            loadSimpleReports();

            loadAggregationReports();
        }
    );
}

/* ==========================
   CRUD ФИЛЬМОВ
========================== */

async function loadMovies() {

    const response =
        await fetch(`${API}/movies`);

    const movies =
        await response.json();

    const container =
        document.getElementById(
            "movies"
        );

    container.innerHTML = "";

    movies.forEach(movie => {

        container.innerHTML += `
            <div class="movie-card">

                <h3>${movie.title}</h3>

                <p><b>Жанр:</b> ${movie.genre}</p>

                <p><b>Год:</b> ${movie.year}</p>

                <p><b>Рейтинг:</b> ${movie.rating}</p>

                <p><b>Продано билетов:</b> ${movie.ticketsSold}</p>

                <button onclick="deleteMovie('${movie._id}')">
                    Удалить
                </button>

            </div>
        `;
    });
}

async function addMovie() {

    const role =
        localStorage.getItem("role");

    if (role === "user") {

        alert("Недостаточно прав");

        return;
    }

    const movie = {

        title:
            document.getElementById("title").value,

        genre:
            document.getElementById("genre").value,

        year:
            Number(
                document.getElementById("year").value
            ),

        rating:
            Number(
                document.getElementById("rating").value
            ),

        ticketsSold:
            Number(
                document.getElementById("ticketsSold").value
            )
    };

    await fetch(`${API}/movies`, {

        method: "POST",

        headers: {
            "Content-Type": "application/json",
            role: role
        },

        body: JSON.stringify(movie)
    });

    loadMovies();

    loadSimpleReports();

    loadAggregationReports();
}

async function deleteMovie(id) {

    const role =
        localStorage.getItem("role");

    const response =
        await fetch(
            `${API}/movies/${id}`,
            {
                method: "DELETE",
                headers: {
                    role: role
                }
            }
        );

    if (response.status === 403) {

        alert(
            "Недостаточно прав"
        );

        return;
    }

    loadMovies();

    loadSimpleReports();

    loadAggregationReports();
}

/* ==========================
   ПРОСТЫЕ ОТЧЕТЫ
========================== */

async function loadSimpleReports() {

    const sciFi =
        await fetch(
            `${API}/reports/scifi`
        );

    const sciFiData =
        await sciFi.json();

    document.getElementById(
        "simpleReport1"
    ).innerHTML =
        renderTitles(sciFiData);

    const after2010 =
        await fetch(
            `${API}/reports/after2010`
        );

    const after2010Data =
        await after2010.json();

    document.getElementById(
        "simpleReport2"
    ).innerHTML =
        renderTitles(after2010Data);

    const rating8 =
        await fetch(
            `${API}/reports/rating8`
        );

    const rating8Data =
        await rating8.json();

    document.getElementById(
        "simpleReport3"
    ).innerHTML =
        renderTitles(rating8Data);
}

function renderTitles(data) {
    if (!data || data.length === 0) {
        return "<p>Нет данных</p>";
    }
    return "<ul>" +
        data.map(m => `<li>${m.title}</li>`).join("") +
        "</ul>";
}

/* ==========================
   АГРЕГАЦИОННЫЕ ОТЧЕТЫ
========================== */

async function loadAggregationReports() {

    const avg =
        await fetch(
            `${API}/reports/average-rating`
        );

    const avgData =
        await avg.json();

    document.getElementById(
        "aggReport1"
    ).innerHTML =
        createTable(avgData);

    const count =
        await fetch(
            `${API}/reports/movies-count`
        );

    const countData =
        await count.json();

    document.getElementById(
        "aggReport2"
    ).innerHTML =
        createTable(countData);

    const tickets =
        await fetch(
            `${API}/reports/tickets-sold`
        );

    const ticketsData =
        await tickets.json();

    document.getElementById(
        "aggReport3"
    ).innerHTML =
        createTable(ticketsData);
}

/* ==========================
   СОЗДАНИЕ HTML ТАБЛИЦЫ
========================== */

function createTable(data) {

    if (!data || data.length === 0) {

        return `
            <p>Нет данных</p>
        `;
    }

    let html =
        `<table class="report-table">`;

    html += "<tr>";

    Object.keys(data[0]).forEach(key => {

        html += `
            <th>${key}</th>
        `;
    });

    html += "</tr>";

    data.forEach(row => {

        html += "<tr>";

        Object.values(row).forEach(value => {

            html += `
                <td>${value}</td>
            `;
        });

        html += "</tr>";
    });

    html += "</table>";

    return html;
}   