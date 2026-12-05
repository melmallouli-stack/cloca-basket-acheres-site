// CLOCA Basket Achères — planning filtrable par catégorie
// Remplacez le tableau MATCHES ci-dessous par vos propres données
// (ou branchez un fetch() vers un export JSON/CSV de votre plateforme).

var MATCHES = [
  { category: 'U9',      label: 'U9 MINI-POUSSINS',   day: 'Samedi 5 décembre',  time: '9h00',  opponent: 'Plateau multi-clubs',               home: true,  venue: 'Gymnase Petite Arche' },
  { category: 'U11',     label: 'U11 POUSSINS',       day: 'Samedi 5 décembre',  time: '10h00', opponent: 'Poissy Basket Club',                home: true,  venue: 'Gymnase Petite Arche' },
  { category: 'U13',     label: 'U13 BENJAMINS',      day: 'Samedi 5 décembre',  time: '11h15', opponent: 'AS Conflans Basket',                home: false, venue: 'Gymnase Jean Moulin, Conflans' },
  { category: 'U15',     label: 'U15 MINIMES',        day: 'Samedi 5 décembre',  time: '13h30', opponent: 'Tues Germanoise',                   home: true,  venue: 'Gymnase Petite Arche' },
  { category: 'U18',     label: 'U18 CADETS',         day: 'Samedi 5 décembre',  time: '15h30', opponent: 'Entente Le Chesnay Versailles',     home: true,  venue: 'Gymnase Petite Arche' },
  { category: 'U18',     label: 'U18F CADETTES',      day: 'Samedi 5 décembre',  time: '18h00', opponent: 'BBC Vélizy-Villacoublay',           home: true,  venue: 'Gymnase Petite Arche' },
  { category: 'Seniors', label: 'SENIORS FÉMININES',  day: 'Dimanche 6 décembre',time: '11h00', opponent: 'Maurepas Basket',                   home: true,  venue: 'Gymnase Petite Arche' },
  { category: 'Seniors', label: 'SENIORS MASCULINS',  day: 'Dimanche 6 décembre',time: '15h00', opponent: 'Montigny Basket',                   home: false, venue: 'Gymnase des Bruyères, Montigny' }
];

document.addEventListener('DOMContentLoaded', function () {
  var pillsContainer = document.querySelector('.filters .container');
  var scheduleEl = document.getElementById('schedule');
  var countEl = document.getElementById('schedule-count');
  if (!pillsContainer || !scheduleEl) return;

  var selected = 'Toutes';

  function render() {
    var filtered = selected === 'Toutes'
      ? MATCHES
      : MATCHES.filter(function (m) { return m.category === selected; });

    if (countEl) {
      countEl.textContent = filtered.length + ' match(s) affiché(s)';
    }

    scheduleEl.innerHTML = '';

    if (filtered.length === 0) {
      var empty = document.createElement('div');
      empty.className = 'empty-state';
      empty.textContent = 'Aucun match prévu pour cette catégorie cette semaine.';
      scheduleEl.appendChild(empty);
      return;
    }

    var days = [];
    filtered.forEach(function (m) {
      if (days.indexOf(m.day) === -1) days.push(m.day);
    });

    days.forEach(function (day) {
      var group = document.createElement('div');
      group.className = 'day-group';

      var heading = document.createElement('h2');
      heading.textContent = day;
      group.appendChild(heading);

      var row = document.createElement('div');
      row.className = 'matches-row';

      filtered.filter(function (m) { return m.day === day; }).forEach(function (m) {
        row.appendChild(buildCard(m));
      });

      group.appendChild(row);
      scheduleEl.appendChild(group);
    });
  }

  function span(className, text) {
    var el = document.createElement('span');
    el.className = className;
    el.textContent = text;
    return el;
  }

  function buildCard(m) {
    var card = document.createElement('div');
    card.className = 'match-card';

    var statusClass = m.home ? 'status-home' : 'status-away';
    var statusLabel = m.home ? 'DOMICILE' : 'EXTÉRIEUR';

    var top = document.createElement('div');
    top.className = 'match-top';
    top.appendChild(span('match-category', m.label));
    top.appendChild(span('match-time', m.time));

    var teams = document.createElement('div');
    teams.className = 'match-teams';
    teams.appendChild(span('team', 'CLOCA Achères'));
    teams.appendChild(span('vs', 'VS'));
    teams.appendChild(span('team', m.opponent));

    var bottom = document.createElement('div');
    bottom.className = 'match-bottom';
    bottom.appendChild(span('match-venue', m.venue));
    bottom.appendChild(span('match-status ' + statusClass, statusLabel));

    card.appendChild(top);
    card.appendChild(teams);
    card.appendChild(bottom);

    return card;
  }

  pillsContainer.querySelectorAll('.pill').forEach(function (btn) {
    btn.addEventListener('click', function () {
      selected = btn.getAttribute('data-category');
      pillsContainer.querySelectorAll('.pill').forEach(function (b) {
        b.classList.toggle('active', b === btn);
      });
      render();
    });
  });

  render();
});
