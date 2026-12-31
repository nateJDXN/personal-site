// Fills the "Last Updated" badge on project pages with the date of the
// latest commit in the project's GitHub repo (front matter `repo:`).
// Unauthenticated GitHub API calls are limited to 60/hour per visitor, so the
// result is cached for the browser session. On any failure the badge stays hidden.
(function () {
  var badge = document.querySelector(".article-updated[data-repo]");
  if (!badge) return;

  var repo = badge.getAttribute("data-repo");
  if (!/^[\w.-]+\/[\w.-]+$/.test(repo)) return;

  var cacheKey = "last-updated:" + repo;

  function show(iso) {
    var date = new Date(iso);
    if (isNaN(date)) return;
    var time = badge.querySelector("time");
    time.setAttribute("datetime", iso);
    time.textContent = date.toLocaleDateString("en-US", {
      month: "long", day: "numeric", year: "numeric"
    });
    badge.hidden = false;
  }

  var cached = null;
  try { cached = sessionStorage.getItem(cacheKey); } catch (e) {}
  if (cached) return show(cached);

  fetch("https://api.github.com/repos/" + repo + "/commits?per_page=1", {
    headers: { Accept: "application/vnd.github+json" }
  })
    .then(function (res) { return res.ok ? res.json() : Promise.reject(res.status); })
    .then(function (commits) {
      var iso = commits[0].commit.committer.date;
      try { sessionStorage.setItem(cacheKey, iso); } catch (e) {}
      show(iso);
    })
    .catch(function () {});
})();
