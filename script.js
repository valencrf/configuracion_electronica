function mostrar() {
  let Z = parseInt(document.getElementById("numero").value);
  let r = document.getElementById("resultado");

  if (!Z || Z < 1 || Z > 118) {
    r.textContent = "Ingresa un número entre 1 y 118.";
    return;
  }

  let orbitales = ["1s","2s","2p","3s","3p","4s","3d","4p","5s","4d","5p","6s","4f","5d","6p","7s","5f","6d","7p"];
  let capacidad = [2,2,6,2,6,2,10,6,2,10,6,2,14,10,6,2,14,10,6];

  let resultado = [];
  let restante = Z;

  for (let i = 0; i < orbitales.length && restante > 0; i++) {
    let e = Math.min(restante, capacidad[i]);
    resultado.push(orbitales[i] + e);
    restante -= e;
  }

  r.textContent = resultado.join(" ");
}
