(function () {
  const app = document.getElementById('app');
  const params = new URLSearchParams(window.location.search);
  const rawSign = (params.get('sign') || window.location.hash.replace('#', '')).trim().toLowerCase();
  const sign = ZODIAC_SIGNS[rawSign];

  if (!sign) {
    app.innerHTML = `
      <section class="card fallback">
        <div class="fallback-emoji">🐑</div>
        <h1>Какой ты барашек в 2027 году?</h1>
        <p>Отсканируй QR-код своего знака зодиака на новогоднем плакате, чтобы открыть свой гороскоп!</p>
      </section>
    `;
    return;
  }

  document.title = `${sign.name} — Гороскоп на 2027 год`;

  app.innerHTML = `
    <header class="card card-header">
      <h1>${sign.name}</h1>
      <p class="subtitle">${sign.dates} • Гороскоп на 2027 год</p>
    </header>

    <section class="card card-horoscope">
      <h2 class="section-label blue">Гороскоп на 2027 год</h2>
      <p class="horoscope-text">${sign.horoscope}</p>

      <h2 class="section-label blue">Поздравление</h2>
      <p class="congrats-text">${sign.congrats}</p>
    </section>

    <section class="card card-sheep">
      <h2 class="section-label red">Какой ты барашек в 2027 году</h2>
      <div class="sheep-photo-wrap">
        <img class="sheep-photo" src="${sign.image}" alt="${sign.name} — барашек 2027" loading="eager" />
      </div>
      <p class="sheep-caption">${sign.sheepText}</p>
    </section>
  `;
})();
