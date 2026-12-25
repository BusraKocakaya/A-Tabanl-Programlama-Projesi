const form = document.getElementById("rezervasyonFormu");
const rezervasyonListesi = document.getElementById("rezervasyonListesi");

if(form&&rezervasyonListesi){
  let reservations =JSON.parse(
    localStorage.getItem("reservation") || "[]"
  );

  function showReservations() {
    rezervasyonListesi.innerHTML = ""; //silinecek

    reservations.forEach(function (reservation){
      const listItem = document.createElement("li");

      listItem.textContent =
        reservation.name +"-"+
        reservation.date + "- Telefon: " +
        reservation.telefonNo + "-"+
        reservation.guests + "kişi-" +
        reservation.email;
      rezervasyonListesi.appendChild(listItem);
    });
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const reservation = {
      name : document.getElementById("misafirAdi").value,
      date : document.getElementById("rezervasyonTarihi").value,
      telefonNo : document.getElementById("telefonNo").value,
      guests : document.getElementById("misafirSayisi").value,
      email : document.getElementById("ePosta").value,
    };

    reservations.push(reservation);

    localStorage.setItem(
      "reservations",
      JSON.stringify(reservations)
    );

    form.reset();
  });

}

const categoryButtons = document.querySelectorAll(".categoryButton");
const menuCategories = document.querySelectorAll(".menu-category");

categoryButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    const selectedCategory = button.dataset.category;

    menuCategories.forEach(function (category) {
      if (
        selectedCategory === "all" ||
        category.dataset.category === selectedCategory
      ) {
        category.style.display = "block";
      } else {
        category.style.display = "none";
      }
    });
  });
});

const helpFeedback = document.getElementById("helpFeedback");
const formMessage = document.getElementById("formMessage");

if (helpFeedback && formMessage) {
  helpFeedback.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !message) {
      formMessage.textContent = "Lütfen tüm alanları doldurun.";
      return;
    }

    if (message.length < 10) {
      formMessage.textContent = "Mesajınız en az 10 karakter olmalı.";
      return;
    }

    formMessage.textContent = "Geri bildiriminiz alındı, teşekkür ederiz!";
    helpFeedback.reset();
  });
}
