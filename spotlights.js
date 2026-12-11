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
   ========================================================= */

var SPOTLIGHTS = [
  {
    month: "January 2027",
    name: "Business Name",
    photo: "images/spotlight-placeholder.svg",
    summary: "One or two sentences that make people want to meet this business. Who they are, what makes them special, and why they love being downtown.",
    page: "spotlight-2027-01.html"
  },
  {
    month: "Example: December 2026",
    name: "Past Spotlight",
    photo: "images/spotlight-placeholder.svg",
    summary: "Example entry so you can see how past spotlights look. Delete it once you have real ones.",
    page: "spotlight-2027-01.html"
  },
  {
    month: "Example: November 2026",
    name: "Past Spotlight",
    photo: "images/spotlight-placeholder.svg",
    summary: "Example entry. Delete it once you have real ones.",
    page: "spotlight-2027-01.html"
  }
];

/* ---------- You don't need to edit below this line ---------- */
(function () {
  function esc(s) { var d = document.createElement('div'); d.textContent = s; return d.innerHTML; }

  // Home page: the big bubble for the newest spotlight
  var feature = document.getElementById('spotlight-feature');
  if (feature && SPOTLIGHTS.length) {
    var s = SPOTLIGHTS[0];
    feature.innerHTML =
      '<div class="spot-photo"><img src="' + s.photo + '" alt="' + esc(s.name) + '"></div>' +
      '<div class="spot-text">' +
        '<p class="eyebrow">Member Spotlight &middot; ' + esc(s.month) + '</p>' +
        '<h2>' + esc(s.name) + '</h2>' +
        '<p>' + esc(s.summary) + '</p>' +
        '<a class="btn" href="' + s.page + '">Read more</a>' +
      '</div>';
  }

  // Spotlight pages: little bubbles for every OTHER spotlight
  var past = document.getElementById('spotlight-past');
  if (past) {
    var here = location.pathname.split('/').pop();
    var html = '';
    SPOTLIGHTS.forEach(function (s) {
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
