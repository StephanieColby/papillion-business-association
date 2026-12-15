/* =========================================================
   MEMBER SPOTLIGHT LIST
   Newest spotlight goes at the TOP of the list.
   The home page always shows the first one in this list,
   and each spotlight page shows the rest as "Past spotlights".

   To add a new month, copy one { ... }, block, paste it at the
   top of the list (right under "var SPOTLIGHTS = ["), and change:
     month   - e.g. "February 2027"
     name    - the business name
     photo   - the photo file in the images folder
     summary - one or two sentences for the home page bubble
     page    - the spotlight page you made from spotlight-template.html
     button  - optional: the button text (leave it out for "Read more")
   ========================================================= */

var SPOTLIGHTS = [
  /* COMING SOON: while this entry is first, the home page shows a
     "coming soon" bubble instead of a spotlight. When the first real
     spotlight is ready, delete this whole block, from the { to the }. */
  {
    month: "Starting January 2027",
    name: "Coming soon",
    photo: "images/spotlight-coming-soon.svg",
    summary: "Each month we'll feature one member business right here: their story, their people, and what makes them part of Papillion. Members, yours could be next.",
    page: "join.html",
    button: "Become a member",
    comingSoon: true
  }
  /* Example of a real entry. Copy it to the top of the list, fill it in,
     and put a comma after its closing } if another entry follows it.
  {
    month: "January 2027",
    name: "Business Name",
    photo: "images/spotlight-2027-01-main.jpg",
    summary: "One or two sentences that make people want to meet this business.",
    page: "spotlight-2027-01.html"
  }
  */
];

/* ---------- You don't need to edit below this line ---------- */
(function () {
  function esc(s) { var d = document.createElement('div'); d.textContent = s; return d.innerHTML; }

  // Home page: the big bubble for the newest spotlight
  var feature = document.getElementById('spotlight-feature');
  if (feature && SPOTLIGHTS.length) {
    var s = SPOTLIGHTS[0];
    feature.innerHTML =
      '<div class="popout"><img src="' + s.photo + '" alt="' + esc(s.name) + '"></div>' +
      '<div>' +
        '<span class="spot-label">Member Spotlight &middot; ' + esc(s.month) + '</span>' +
        '<h2>' + esc(s.name) + '</h2>' +
        '<p>' + esc(s.summary) + '</p>' +
        '<a class="btn dark" href="' + s.page + '">' + esc(s.button || 'Read more') + '</a>' +
      '</div>';
  }

  // Spotlight pages: little bubbles for every OTHER spotlight
  var past = document.getElementById('spotlight-past');
  if (past) {
    var here = location.pathname.split('/').pop();
    var html = '';
    SPOTLIGHTS.forEach(function (s) {
      if (s.comingSoon) return;
      if (s.page === here && s === SPOTLIGHTS.filter(function (x) { return x.page === here; })[0]) return;
      html += '<a class="bubble" href="' + s.page + '">' +
                '<img src="' + s.photo + '" alt="">' +
                '<strong>' + esc(s.name) + '</strong>' +
                '<span>' + esc(s.month) + '</span>' +
              '</a>';
    });
    past.innerHTML = html || '<p>Past spotlights will appear here.</p>';
  }
})();
