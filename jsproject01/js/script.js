function reload() {
  var msg = document.querySelector("div.message");
  var img = document.querySelector("img.imgh");
  var ddate = new Date();
  var thour = ddate.getHours();
  var tmin = ddate.getMinutes();
  msg.innerText = `São ${thour} horas e ${tmin} minutos.`;
  if (thour >= 0 && thour < 5) {
    // Madrugada
    img.src = "img/dawn.jpg";
    document.body.style.background = "#2c3e50";
  } else if (thour >= 5 && thour <= 12) {
    // Manhã
    img.src = "img/morning.jpg";
    document.body.style.background = "#e67e22";
  } else if (thour >= 13 && thour <= 18) {
    // Tarde
    img.src = "img/afternoon.jpg";
    document.body.style.background = "#f39c12";
  } else {
    // Noite
    img.src = "img/night.jpg";
    document.body.style.background = "#1f4d7cff";
  }
}
