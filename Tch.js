let reservations = [];
const form = document.getElementById("rezervasyonFormu");
const rezervasyonListesi = document.getElementById("rezervasyonListesi");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.getElementById("misafirAdi").value;
  const date = document.getElementById("rezervasyonTarihi").value;
  const telefonNo = document.getElementById("telefonNo").value;
  const guests = document.getElementById("misafirSayisi").value;
  const email = document.getElementById("ePosta").value;

  const reservation = {
    name: name,
    date: date,
    time: telefonNo,
    guests: guests,
    email: email
  };

  reservations.push(reservation);

  const listItem = document.createElement("li");
  listItem.textContent =
    name + " — " + date + ", " + time + " — " + guests + " kişi";

  rezervasyonListesi.appendChild(listItem);

  form.reset();
});
