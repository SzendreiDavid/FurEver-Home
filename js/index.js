// footer
fetch("footer.html")
  .then(r => r.text())
  .then(html => document.getElementById("footer").innerHTML = html);

function includeHtml(name) {
    fetch(`./${name}.html`)
        .then(response => response.text())
        .then(html => document.querySelector(name).innerHTML = html);
}

function valasztFaj(faj) {
    if (faj == "kutya") {
        document.getElementById("fajgomb").innerText = "Kutya";
        document.getElementById("allatlista").innerHTML = `
            <li><a class="dropdown-item" href="#" onclick="valasztAllat('Morzsi')">Morzsi</a></li>
            <li><a class="dropdown-item" href="#" onclick="valasztAllat('Bodri')">Bodri</a></li>
            <li><a class="dropdown-item" href="#" onclick="valasztAllat('Zeusz')">Zeusz</a></li>
            <li><a class="dropdown-item" href="#" onclick="valasztAllat('Cuki')">Cuki</a></li>
            <li><a class="dropdown-item" href="#" onclick="valasztAllat('Pötyi')">Pötyi</a></li>
        `;
    } 
    else if (faj == "macska") {
        document.getElementById("fajgomb").innerText = "Macska";
        document.getElementById("allatlista").innerHTML = `
            <li><a class="dropdown-item" href="#" onclick="valasztAllat('Mozsi')">Mozsi</a></li>
            <li><a class="dropdown-item" href="#" onclick="valasztAllat('Helga')">Helga</a></li>
            <li><a class="dropdown-item" href="#" onclick="valasztAllat('Madár')">Madár</a></li>
            <li><a class="dropdown-item" href="#" onclick="valasztAllat('Doromb')">Doromb</a></li>
            <li><a class="dropdown-item" href="#" onclick="valasztAllat('Vidi')">Vidi</a></li>
        `;
    } 
    else if (faj == "horcsog") {
        document.getElementById("fajgomb").innerText = "Hörcsög";
        document.getElementById("allatlista").innerHTML = `
            <li><a class="dropdown-item" href="#" onclick="valasztAllat('Gombóc')">Gombóc</a></li>
            <li><a class="dropdown-item" href="#" onclick="valasztAllat('Fürgi')">Fürgi</a></li>
            <li><a class="dropdown-item" href="#" onclick="valasztAllat('Nutella')">Nutella</a></li>
            <li><a class="dropdown-item" href="#" onclick="valasztAllat('Kenyér')">Kenyér</a></li>
            <li><a class="dropdown-item" href="#" onclick="valasztAllat('Lusti')">Lusti</a></li>
        `;
    }

    document.getElementById("allatgomb").innerText = "Válassza ki mely állatokkal szeretne időpontban találkozni";
}

function valasztAllat(nev) {
    document.getElementById("allatgomb").innerText = nev;
}



const cellak = document.querySelectorAll('.naptar td');
const datumInput = document.querySelector('input[type="date"]');

let aktualisDatum = new Date(2026, 9, 1);

cellak.forEach(cella => {
    const ev = aktualisDatum.getFullYear();
    const honap = String(aktualisDatum.getMonth() + 1).padStart(2, '0');
    const nap = String(aktualisDatum.getDate()).padStart(2, '0');

    cella.dataset.datum = `${ev}-${honap}-${nap}`;
    cella.innerText = aktualisDatum.getDate();


    cella.addEventListener('click', function() {
        cellak.forEach(c => c.classList.remove('aktiv'));
        this.classList.add('aktiv');
        datumInput.value = this.dataset.datum;
    });

    aktualisDatum.setDate(aktualisDatum.getDate() + 1);
});


datumInput.addEventListener('change', function() {
    const kivalasztottDatum = this.value;

    cellak.forEach(c => {
        c.classList.remove('aktiv');
        if (c.dataset.datum === kivalasztottDatum) {
            c.classList.add('aktiv');
        }
    });
});

document.getElementById("vegosszeg").innerText =
    Math.floor(Math.random() * (2800 - 1500 + 1)) + 1500;