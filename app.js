const usuario = "DianaJaninOaxacaPerez";
fetch(`https://api.github.com/users/${usuario}`)
  .then(res => res.json())
  .then(data => {
    document.getElementById("perfil").innerHTML = `
      <img src="${data.avatar_url}" width="150">
      <h3>${data.name || usuario}</h3>
      <p>${data.bio || "Sin biografía"}</p>
      <p>${data.location || "Ubicación no disponible"}</p>
    `;
  });
fetch(`https://api.github.com/users/${usuario}/repos?sort=updated&per_page=6&type=owner&direction=desc`)
  .then(res => res.json())
  .then(repos => {
    let html = "";
    repos.forEach(repo => {

      let enlaceWeb = repo.homepage 
        ? repo.homepage 
        : `https://${usuario}.github.io/${repo.name}/`;
      html += `
        <div class="tarjeta">
          <h3>${repo.name}</h3>
          <a href="${enlaceWeb}" target="_blank">Ver Página Web</a>
        </div>
      `;
    });

    document.getElementById("repos").innerHTML = html;
  });
fetch(`https://api.github.com/users/${usuario}/followers?per_page=5`)
  .then(res => res.json())
  .then(followers => {
    let html = "";
    followers.forEach(f => {
      html += `
        <img src="${f.avatar_url}" width="60" style="border-radius:50%; margin:5px;">
      `;
    });
    document.getElementById("followers").innerHTML = html;
  });
