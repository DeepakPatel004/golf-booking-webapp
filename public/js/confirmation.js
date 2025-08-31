setTimeout(()=>{
window.location.href = "/";
},1500)

const params = new URLSearchParams(window.location.search);
const id = params.get('id');
localStorage.setItem("uuid",id);
