// Lista "Shows que você esteve" do editor de perfil do fórum: busca, filtro por ano e marcação.
// Dados: /media/shows-carreira.json (gerado por scripts/forum-shows/gerar.mjs). As marcas ficam num Set,
// então mudar a busca não perde nada. Uso: const l = ShowsQueFui.montar(div, shows, marcados, aoMudar); l.ids()
(function (raiz) {
  "use strict";
  const POR_VEZ = 150;
  const norm = (t) => String(t || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  const dataBR = (iso) => iso.split("-").reverse().join("/");

  // Cada palavra da busca tem que aparecer em algum lugar (artista, casa, cidade, data).
  function filtrar(shows, { busca = "", ano = "", soMarcados = false } = {}, marcados = new Set()) {
    const palavras = norm(busca).split(/\s+/).filter(Boolean);
    return shows.filter((s) => {
      if (soMarcados && !marcados.has(s.id)) return false;
      if (ano && !s.date.startsWith(ano)) return false;
      const alvo = norm(`${s.artist} ${s.venue} ${s.city} ${s.date} ${dataBR(s.date)}`);
      return palavras.every((p) => alvo.includes(p));
    });
  }

  function montar(div, shows, iniciais, aoMudar) {
    const marcados = new Set(iniciais);
    const estado = { busca: "", ano: "", soMarcados: false };
    const anos = [...new Set(shows.map((s) => s.date.slice(0, 4)))].sort().reverse();
    const campo = "background:var(--bg-card-sunk);border:1px solid var(--divider);padding:9px;font-family:var(--font-mono);font-size:13px;color:var(--ink);outline:none;min-width:0";
    div.innerHTML = `
      <div style="display:grid;grid-template-columns:1fr 104px;gap:8px;margin-bottom:6px">
        <input data-busca type="search" aria-label="Buscar show" placeholder="Cidade, estádio ou data" style="${campo}">
        <select data-ano aria-label="Ano" style="${campo}"><option value="">Todos</option>${anos.map((a) => `<option>${a}</option>`).join("")}</select>
      </div>
      <label style="display:flex;gap:8px;align-items:center;font-family:var(--font-mono);font-size:11px;color:var(--ink-dim);margin-bottom:6px;cursor:pointer"><input data-so type="checkbox"> Só os que marquei</label>
      <div data-lista style="height:220px;overflow-y:auto;border:1px solid var(--divider);background:var(--bg-card-sunk);padding:6px"></div>
      <div style="font-family:var(--font-mono);font-size:10px;color:var(--ink-dim);margin-top:5px"><span data-total aria-live="polite"></span> · Datas e locais via <a href="https://www.setlist.fm" target="_blank" rel="noopener" style="color:inherit">setlist.fm</a></div>`;
    const lista = div.querySelector("[data-lista]");
    const total = div.querySelector("[data-total]");

    function linha(s) {
      const l = document.createElement("label");
      l.style.cssText = "display:flex;align-items:center;gap:8px;padding:7px 6px;cursor:pointer;border-bottom:1px dotted var(--divider);font-family:var(--font-mono);font-size:11px";
      const c = document.createElement("input");
      c.type = "checkbox"; c.value = s.id; c.checked = marcados.has(s.id);
      const t = document.createElement("span");
      t.style.flex = "1";
      t.textContent = `${dataBR(s.date)} · ${s.artist} · ${s.venue}, ${s.city}`;
      l.append(c, t);
      return l;
    }
    function desenhar() {
      const achados = filtrar(shows, estado, marcados);
      lista.replaceChildren(...achados.slice(0, POR_VEZ).map(linha));
      lista.scrollTop = 0;
      if (!achados.length) lista.textContent = "Nenhum show encontrado.";
      total.textContent = achados.length > POR_VEZ
        ? `Mostrando ${POR_VEZ} de ${achados.length}: busque ou escolha o ano`
        : `${achados.length} show${achados.length === 1 ? "" : "s"}`;
    }
    lista.addEventListener("change", (e) => {
      if (e.target.checked) marcados.add(e.target.value); else marcados.delete(e.target.value);
      aoMudar(marcados.size);
    });
    div.querySelector("[data-busca]").addEventListener("input", (e) => { estado.busca = e.target.value; desenhar(); });
    div.querySelector("[data-ano]").addEventListener("change", (e) => { estado.ano = e.target.value; desenhar(); });
    div.querySelector("[data-so]").addEventListener("change", (e) => { estado.soMarcados = e.target.checked; desenhar(); });
    desenhar();
    return { ids: () => [...marcados] };
  }

  raiz.ShowsQueFui = { filtrar, montar };
})(typeof window === "undefined" ? globalThis : window);
