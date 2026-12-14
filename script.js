document.getElementById("year").textContent = new Date().getFullYear();
function sendEnquiry(e){
  e.preventDefault();
  const f = new FormData(e.target);
  const msg = `Hello EZ-KleanS Solutions,%0A%0AName: ${encodeURIComponent(f.get("name"))}%0ACompany: ${encodeURIComponent(f.get("company")||"Not provided")}%0AService: ${encodeURIComponent(f.get("service"))}%0ARequirement: ${encodeURIComponent(f.get("message"))}%0A%0APlease contact me.`;
  window.open("https://wa.me/918108567993?text="+msg,"_blank");
}