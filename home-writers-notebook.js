(() => {
  const badge = document.querySelector(".home-writers-notebook-new");
  if (!badge) return;

  const url = new URL("https://rjkzlpdoaldwbgjpicrv.supabase.co/rest/v1/writer_notes");
  url.searchParams.set("select", "published_at");
  url.searchParams.set("is_public", "eq.true");
  url.searchParams.set("order", "published_at.desc.nullslast");
  url.searchParams.set("limit", "1");

  const key = "sb_publishable_o-ayN4jSeqDkAWSP2W4uNA_-Dsl624v";
  fetch(url, {
    cache: "no-store",
    headers: { apikey: key, Authorization: `Bearer ${key}` }
  })
    .then((response) => {
      if (!response.ok) throw new Error("Could not load public notes");
      return response.json();
    })
    .then((notes) => {
      const publishedAt = Date.parse(notes?.[0]?.published_at || "");
      const age = Date.now() - publishedAt;
      badge.hidden = !(Number.isFinite(age) && age >= 0 && age <= 14 * 24 * 60 * 60 * 1000);
    })
    .catch(() => {
      badge.hidden = true;
    });
})();
