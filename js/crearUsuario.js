const API_URL = "https://backendmunecos-1.onrender.com/";
const token = localStorage.getItem("token");

document.getElementById("formUsuario").addEventListener("submit", async (e) => {

  e.preventDefault();

  const data = {
    username: document.getElementById("nombre").value,
    password: document.getElementById("password").value
  };

  const res = await fetch(`${API_URL}/usuarios`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${token}`
    },
    body: JSON.stringify(data)
  });

  const result = await res.json();
  console.log(result);
  if(result.success){
    alert("Usuario creado");
  } else {
    alert(result.message);
  }

});