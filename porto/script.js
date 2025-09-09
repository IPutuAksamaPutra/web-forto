// Inisialisasi EmailJS
(function() {
  emailjs.init("VxMJjL2jlinSG-z3g"); // Ganti dengan Public Key dari EmailJS
})();

// Event submit form
document.getElementById("contact-form").addEventListener("submit", function(event) {
  event.preventDefault();

  emailjs.sendForm("service_wpyh0eq", "template_jkkwnqi", this)
    .then(() => {
      alert("✅ Pesan berhasil dikirim!");
      this.reset();
    }, (error) => {
      alert("❌ Gagal mengirim: " + JSON.stringify(error));
    });
});
