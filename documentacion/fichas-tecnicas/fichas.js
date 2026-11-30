(() => {
  const input = document.getElementById("busqueda");
  const clear = document.getElementById("limpiar");
  const list = document.getElementById("resultados");
  const status = document.getElementById("estado");
  const counter = document.getElementById("contador");
  let fichas = [];

  const normalizar = value => String(value || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase("es")
    .trim();

  function render() {
    const term = normalizar(input.value);
    const found = fichas.filter(item => normalizar(item.title).includes(term));
    list.replaceChildren();
    counter.textContent = `${found.length} de ${fichas.length} fichas`;
    status.hidden = found.length > 0;
    status.textContent = term ? "No se han encontrado fichas con esa búsqueda." : "No hay fichas disponibles.";

    found.forEach(item => {
      const row = document.createElement("article");
      row.className = "ficha";

      const icon = document.createElement("div");
      icon.className = "pdf-icono";
      icon.textContent = "PDF";

      const info = document.createElement("div");
      info.className = "ficha-info";

      const name = document.createElement("h3");
      name.className = "ficha-nombre";
      name.textContent = item.title;

      const detail = document.createElement("div");
      detail.className = "ficha-detalle";
      detail.textContent = `Parte ${item.part} · Página ${item.page}`;

      const link = document.createElement("a");
      link.className = "abrir";
      link.href = `fichas-parte-${item.part}.pdf#page=${item.page}`;
      link.target = "_blank";
      link.rel = "noopener";
      link.textContent = "Abrir PDF";
      link.setAttribute("aria-label", `Abrir ficha técnica ${item.title}`);

      info.append(name, detail);
      row.append(icon, info, link);
      list.append(row);
    });
  }

  input.addEventListener("input", render);
  clear.addEventListener("click", () => { input.value = ""; input.focus(); render(); });

  fetch("fichas.json")
    .then(response => {
      if (!response.ok) throw new Error("No se ha podido cargar el índice de fichas.");
      return response.json();
    })
    .then(data => {
      fichas = data;
      render();
    })
    .catch(error => {
      counter.textContent = "Error al cargar";
      status.textContent = error.message;
      status.classList.add("error");
    });
})();
