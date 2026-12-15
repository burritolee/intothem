(() => {
  const publishedTime = (post) => {
    const time = Date.parse(post.publishedAt || "");
    return Number.isFinite(time) ? time : 0;
  };
  const posts = (window.INTOTHEM_TODAY_POSTS || [])
    .map((post, index) => ({ post, index }))
    .sort((a, b) => publishedTime(b.post) - publishedTime(a.post) || a.index - b.index)
    .map(({ post }) => post);
  const latest = posts[0];
  if (!latest) return;
  const pinnedCoverPost = posts.find((post) => post.storyId === window.INTOTHEM_TODAY_PINNED_COVER_STORY_ID);
  const coverPost = pinnedCoverPost
    || posts.find((post) => post.featureOnCover !== false)
    || latest;
  const coverPosts = pinnedCoverPost ? [coverPost] : coverPost.coverGroup
    ? posts.filter((post) => post.featureOnCover !== false && post.coverGroup === coverPost.coverGroup)
    : [coverPost];
  const hasMultipleCoverStories = coverPosts.length > 1;
  const coverTitle = hasMultipleCoverStories
    ? coverPost.coverTitle || coverPosts.map((post) => post.title).join(" · ")
    : coverPost.featureTitle || coverPost.title;
  const coverSummary = hasMultipleCoverStories
    ? coverPost.coverSummary || coverPosts.map((post) => post.summary).join(" ")
    : coverPost.summary;
  const previousInSeries = latest.series
    ? posts.slice(1).filter((post) => post.series === latest.series)
    : [];

  const setText = (selector, value) => {
    const node = document.querySelector(selector);
    if (node) node.textContent = value;
  };
  const setHref = (selector, value) => {
    const node = document.querySelector(selector);
    if (node) node.href = value;
  };

  // 로컬 홈페이지의 인투뎀 투데이 진입 영역.
  setText(".today-feature-series", coverPost.category);
  setText(".today-feature-title", coverTitle);
  setText(".today-feature-desc", coverSummary);
  setHref(".today-feature-link", coverPost.href);
  setText(".now-today-feature strong", coverTitle);

  // 인투뎀 투데이의 첫 표제와 기사 소개를 한 기록에서 함께 갱신합니다.
  const leadTitle = document.getElementById("lead-title");
  if (!leadTitle) return;
  leadTitle.textContent = coverTitle;
  setText(".lead-heading .standfirst", coverSummary);

  const leadCopy = document.querySelector(".lead-copy");
  if (leadCopy) {
    leadCopy.classList.toggle("lead-copy--multiple", hasMultipleCoverStories);
    if (hasMultipleCoverStories) {
      const features = coverPosts.map((post, index) => {
        const feature = document.createElement("section");
        feature.className = "lead-feature";
        const kicker = document.createElement("p");
        kicker.className = "kicker";
        kicker.textContent = `${String(index + 1).padStart(2, "0")} / ${post.category}`;
        const heading = document.createElement("h3");
        heading.textContent = post.title;
        const summary = document.createElement("p");
        summary.textContent = post.storySummary || post.summary;
        const link = document.createElement("a");
        link.className = "read-link";
        link.href = post.href;
        link.textContent = post.series === "studio-art" ? "작업 노트 읽기" : "이야기 읽기";
        feature.append(kicker, heading, summary, link);
        return feature;
      });
      leadCopy.replaceChildren(...features);
    } else {
      const paragraphs = (coverPost.leadParagraphs || []).map((text) => {
        const p = document.createElement("p");
        p.textContent = text;
        return p;
      });
      const link = document.createElement("a");
      link.className = "read-link";
      link.href = coverPost.href;
      link.textContent = "첫 기사 읽기";
      leadCopy.replaceChildren(...paragraphs, link);
    }
  }

  // 최신 기사를 첫 번째 카드로 올리고, 이번 표지에 실린 기사에 NEW를 붙입니다.
  const stories = document.querySelector(".stories");
  if (stories) {
    let story = latest.storyId && document.getElementById(latest.storyId)?.closest(".story");
    if (!story) {
      story = document.createElement("article");
      story.className = "story";
      story.id = latest.storyId || "story-latest";
      const kicker = document.createElement("p");
      kicker.className = "kicker";
      kicker.textContent = latest.category;
      const heading = document.createElement("h3");
      heading.textContent = latest.title;
      let visual;
      const imageSource = latest.storyImage || (latest.series === "jeffrey-meditation"
        ? "assets/intothem-today-meditation-photo-line.png"
        : null);
      if (imageSource) {
        visual = document.createElement("figure");
        visual.className = `story-figure${latest.series === "jeffrey-meditation" ? " meditation-illustration" : ""}`;
        const img = document.createElement("img");
        img.src = imageSource;
        img.alt = latest.storyImageAlt || latest.title;
        img.loading = "lazy";
        img.decoding = "async";
        const photoMotion = document.createElement("span");
        photoMotion.className = "photo-motion";
        photoMotion.append(img);
        visual.append(photoMotion);
      } else {
        visual = document.createElement("div");
        visual.className = "topic-mark";
        visual.textContent = latest.category;
      }
      const copy = document.createElement("div");
      copy.className = "story-copy";
      const description = document.createElement("p");
      description.textContent = latest.summary;
      const link = document.createElement("a");
      link.className = "read-link";
      link.href = latest.href;
      link.textContent = "기사 읽기";
      copy.append(description, link);
      story.append(kicker, heading, visual, copy);
    }
    let replacedStoryId = null;
    if (latest.series) {
      story.dataset.series = latest.series;
      stories.querySelectorAll(`.story[data-series="${latest.series}"]`).forEach((item) => {
        if (item !== story) {
          replacedStoryId ||= item.querySelector("h3")?.id || item.id;
          item.remove();
        }
      });
    }
    // 같은 storyId의 기존 카드가 재사용되어도 새 기사의 사진을 보여 줍니다.
    const imageSource = latest.storyImage || (latest.series === "jeffrey-meditation"
      ? "assets/intothem-today-meditation-photo-line.png"
      : null);
    const storyImage = story.querySelector(".story-figure img");
    if (imageSource && storyImage) {
      storyImage.src = imageSource;
      storyImage.alt = latest.storyImageAlt || latest.title;
    }
    const latestNav = document.getElementById("latest-nav");
    if (latestNav) {
      const oldLatestHref = latestNav.getAttribute("href");
      const oldLatestText = latestNav.textContent.replace(/\s*·\s*NEW\s*$/, "");
      const replacedNav = replacedStoryId
        ? [...document.querySelectorAll(".section-index a")].find((anchor) =>
            anchor !== latestNav && anchor.getAttribute("href") === `#${replacedStoryId}`)
        : null;
      if (replacedNav) {
        replacedNav.href = oldLatestHref;
        replacedNav.textContent = oldLatestText;
      }
      latestNav.href = `#${latest.storyId || story.id}`;
      latestNav.textContent = `${latest.navLabel || latest.category} · NEW`;
    }
    document.querySelectorAll(".section-index a").forEach((anchor) => {
      if (anchor !== latestNav) anchor.textContent = anchor.textContent.replace(/\s*·\s*NEW\s*$/, "");
    });
    coverPosts.slice(1).forEach((post) => {
      const anchor = [...document.querySelectorAll(".section-index a")].find((item) =>
        item !== latestNav && item.getAttribute("href") === `#${post.storyId}`);
      if (anchor) anchor.textContent = `${post.navLabel || anchor.textContent} · NEW`;
    });
    const heading = story.querySelector("h3");
    if (heading) heading.textContent = latest.series === "jeffrey-meditation"
      ? `${String(previousInSeries.length + 1).padStart(2, "0")} · ${latest.title}`
      : latest.title;
    const storyCopy = story.querySelector(".story-copy");
    if (storyCopy) {
      const description = document.createElement("p");
      description.textContent = latest.storySummary || latest.summary;
      const link = document.createElement("a");
      link.className = "read-link";
      link.href = latest.href;
      link.textContent = "기사 읽기";
      const links = [description, link];
      story.querySelector(".meditation-archive")?.remove();
      if (latest.series === "jeffrey-meditation" && previousInSeries.length) {
        const archive = document.createElement("details");
        archive.className = "meditation-archive";
        const heading = document.createElement("summary");
        heading.textContent = "이전 묵상";
        const list = document.createElement("ol");
        previousInSeries.forEach((previousPost, index) => {
          const item = document.createElement("li");
          const previousLink = document.createElement("a");
          previousLink.href = previousPost.href;
          const title = document.createElement("span");
          title.textContent = `${String(previousInSeries.length - index).padStart(2, "0")} · ${previousPost.title}`;
          const arrow = document.createElement("span");
          arrow.className = "meditation-archive-arrow";
          arrow.setAttribute("aria-hidden", "true");
          arrow.textContent = "→";
          previousLink.append(title, arrow);
          item.append(previousLink);
          list.append(item);
        });
        archive.append(heading, list);
        story.append(archive);
      } else {
        previousInSeries.forEach((previousPost) => {
          const previousLink = document.createElement("a");
          previousLink.className = "previous-article-link";
          previousLink.href = previousPost.href;
          previousLink.textContent = `전 기사보기 · ${previousPost.title}`;
          links.push(previousLink);
        });
      }
      storyCopy.replaceChildren(...links);
    }
    stories.prepend(story);
    coverPosts.slice(1).reverse().forEach((post) => {
      const featuredStory = post.storyId && document.getElementById(post.storyId)?.closest(".story");
      if (featuredStory && featuredStory !== story) story.after(featuredStory);
    });
    stories.querySelectorAll(".new-badge").forEach((badge) => badge.remove());
    const newStoryIds = new Set([...coverPosts, latest].map((post) => post.storyId));
    [...stories.children].filter((child) => child.classList.contains("story")).forEach((item, index) => {
      const kicker = item.querySelector(".kicker");
      if (!kicker) return;
      const category = kicker.textContent.replace(/^\d{2}\s*\/\s*/, "").trim();
      kicker.textContent = `${String(index + 1).padStart(2, "0")} / ${category}`;
      if (newStoryIds.has(item.querySelector("h3")?.id || item.id)) {
        const badge = document.createElement("span");
        badge.className = "new-badge";
        badge.textContent = "NEW";
        kicker.append(" ", badge);
      }
    });
  }
  document.title = `${coverTitle} · 인투뎀 투데이`;
})();
