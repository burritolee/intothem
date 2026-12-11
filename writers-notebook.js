(function () {
  "use strict";

  const SUPABASE_URL = "https://rjkzlpdoaldwbgjpicrv.supabase.co";
  const SUPABASE_KEY = "sb_publishable_o-ayN4jSeqDkAWSP2W4uNA_-Dsl624v";
  const WRITERS_AUTH_STORAGE_KEY = "intothem-writers-notebook-session";
  try {
    window.localStorage.removeItem("intothem-writers-notebook-auth-token");
  } catch (_error) {
    // 사생활 보호 설정으로 저장소 접근이 막혀도 세션 저장은 계속 시도합니다.
  }
  const client = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY, {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: false,
      storageKey: WRITERS_AUTH_STORAGE_KEY,
      storage: window.sessionStorage
    }
  });

  const roomGrid = document.querySelector("#writer-room-grid");
  const filter = document.querySelector("#note-filter");
  const publicList = document.querySelector("#public-note-list");
  const publicDataAlert = document.querySelector("#public-data-alert");
  const publicDataMessage = document.querySelector("#public-data-message");
  const publicDataRetry = document.querySelector("#public-data-retry");
  const writerWriteButton = document.querySelector("#writer-write-button");
  const writerCodeDialog = document.querySelector("#writer-code-dialog");
  const writerCodeForm = document.querySelector("#writer-code-form");
  const writerCodeInput = document.querySelector("#writer-code");
  const writerCodeClose = document.querySelector("#writer-code-close");
  const writerCodeNote = document.querySelector("#writer-code-note");
  const sessionBox = document.querySelector("#writer-session");
  const sessionName = document.querySelector("#session-writer-name");
  const logoutButton = document.querySelector("#writer-logout");
  const studio = document.querySelector("#writer-studio");
  const noteForm = document.querySelector("#note-editor");
  const editorNote = document.querySelector("#editor-note");
  const noteCount = document.querySelector(".note-count");
  const myList = document.querySelector("#my-note-list");
  const newNoteButton = document.querySelector("#new-note-button");
  const cancelNoteButton = document.querySelector("#cancel-note-button");
  const noteReader = document.querySelector("#note-reader");
  const noteReaderClose = document.querySelector("#note-reader-close");
  const noteReaderTitle = document.querySelector("#note-reader-title");
  const noteReaderMeta = document.querySelector("#note-reader-meta");
  const noteReaderContent = document.querySelector("#note-reader-content");

  let profiles = [];
  let publicNotes = [];
  let myNotes = [];
  let currentProfile = null;
  let activeAuthor = "all";
  let desiredSessionUserId = null;
  let publicDataUnavailable = false;
  let publicDataIncomplete = false;

  const fallbackBurritoProfile = {
    user_id: "burrito-static",
    display_name: "브리또",
    public_slug: "burrito-static",
    slot_number: 1,
    bio: "브리또의 공개 습작"
  };
  const roomNames = { 1: "브리또", 2: "하나로 샴푸", 3: "시연하다", 4: "노기의 춤" };
  const fallbackBurritoNotes = Array.isArray(window.BURRITO_PUBLIC_NOTES) ? window.BURRITO_PUBLIC_NOTES : [];

  function setMessage(element, message, type) {
    element.textContent = message;
    element.classList.toggle("is-error", type === "error");
    element.classList.toggle("is-success", type === "success");
  }

  function formatDate(value) {
    return new Intl.DateTimeFormat("ko-KR", {
      year: "numeric",
      month: "long",
      day: "numeric",
      timeZone: "Asia/Seoul"
    }).format(new Date(value));
  }

  function excerpt(text, limit) {
    const clean = text.trim();
    return clean.length > limit ? `${clean.slice(0, limit)}…` : clean;
  }

  function emptyBox(target, copyText) {
    target.replaceChildren();
    const box = document.createElement("div");
    box.className = "writers-empty";
    const copy = document.createElement("p");
    copy.textContent = copyText;
    box.append(copy);
    target.append(box);
  }

  function noteKey(note) {
    return note.slug || note.id;
  }

  function writerDisplayName(profile) {
    // 기존 DB의 기본 이름도 새 방 이름으로 표시하되, 다른 작가명은 유지합니다.
    if ((profile?.slot_number === 4 || profile?.public_slug === "writer-04")
      && profile?.display_name === "작가 04") return roomNames[4];
    return profile?.display_name || "";
  }

  function authorName(note) {
    return writerDisplayName(note.writer_profiles) || "인투뎀 작가";
  }

  function authorSlug(note) {
    return note.writer_profiles?.public_slug
      || profiles.find((profile) => profile.user_id === note.author_id)?.public_slug
      || note.author_id;
  }

  function publicDate(note) {
    return note.published_at || note.created_at;
  }

  function openNoteReader(note, updateAddress = true) {
    noteReaderTitle.textContent = note.title;
    noteReaderMeta.textContent = `${authorName(note)} · ${formatDate(publicDate(note))}`;
    noteReaderContent.textContent = note.content.replace(/\n{3,}/g, "\n\n");
    if (!noteReader.open) noteReader.showModal();
    noteReaderTitle.focus({ preventScroll: true });
    document.body.classList.add("is-reading-note");
    if (updateAddress) {
      const url = new URL(window.location.href);
      url.searchParams.set("author", authorSlug(note));
      url.searchParams.set("note", noteKey(note));
      window.history.pushState({ note: noteKey(note) }, "", url);
    }
  }

  function closeNoteReader(updateAddress = true) {
    if (noteReader.open) noteReader.close();
    document.body.classList.remove("is-reading-note");
    if (updateAddress) {
      const url = new URL(window.location.href);
      url.searchParams.delete("note");
      window.history.pushState({}, "", url);
    }
  }

  function renderRooms() {
    roomGrid.replaceChildren();
    for (let slot = 1; slot <= 5; slot += 1) {
      const profile = profiles.find((item) => item.slot_number === slot);
      const count = profile ? publicNotes.filter((note) => note.author_id === profile.user_id).length : 0;
      const room = document.createElement("article");
      room.className = "writer-room";
      room.tabIndex = profile ? 0 : -1;
      room.dataset.author = profile?.user_id || "";
      const number = document.createElement("span");
      const name = document.createElement("h3");
      const copy = document.createElement("p");
      number.textContent = String(slot).padStart(2, "0");
      name.textContent = writerDisplayName(profile) || roomNames[slot] || `작가 ${String(slot).padStart(2, "0")}`;
      copy.textContent = publicDataIncomplete
        ? (count ? `현재 보이는 글 ${count}편` : "글 목록을 불러오지 못했습니다.")
        : profile
          ? (count ? `공개된 글 ${count}편` : "아직 공개된 글이 없습니다.")
          : "작가를 기다리고 있습니다.";
      room.append(number, name, copy);
      if (profile) {
        const selectRoom = () => selectAuthor(profile.user_id);
        room.addEventListener("click", selectRoom);
        room.addEventListener("keydown", (event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            selectRoom();
          }
        });
      }
      roomGrid.append(room);
    }
  }

  function renderFilters() {
    filter.replaceChildren();
    const options = [{ id: "all", name: "전체" }, ...profiles.map((profile) => ({ id: profile.user_id, name: writerDisplayName(profile) }))];
    options.forEach((option) => {
      const button = document.createElement("button");
      button.type = "button";
      button.dataset.author = option.id;
      button.textContent = option.name;
      button.classList.toggle("is-active", activeAuthor === option.id);
      button.addEventListener("click", () => selectAuthor(option.id));
      filter.append(button);
    });
  }

  function selectAuthor(authorId) {
    activeAuthor = authorId;
    document.querySelectorAll(".writer-room").forEach((room) => {
      room.classList.toggle("is-active", room.dataset.author === authorId);
    });
    renderFilters();
    renderPublicNotes();
    document.querySelector("#public-notes-title").scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function renderPublicNotes() {
    const notes = activeAuthor === "all" ? publicNotes : publicNotes.filter((note) => note.author_id === activeAuthor);
    if (!notes.length) {
      emptyBox(publicList, publicDataIncomplete ? "공개된 글을 불러오지 못했습니다. 잠시 후 다시 시도해주세요." : "아직 공개된 습작이 없습니다.");
      return;
    }
    publicList.replaceChildren();
    notes.forEach((note) => {
      const article = document.createElement("article");
      article.className = "public-note";
      article.id = `note-${noteKey(note)}`;
      const meta = document.createElement("div");
      meta.className = "public-note-meta";
      const writer = document.createElement("strong");
      const date = document.createElement("time");
      writer.textContent = authorName(note);
      date.dateTime = publicDate(note);
      date.textContent = formatDate(publicDate(note));
      meta.append(writer, document.createElement("br"), date);
      const body = document.createElement("div");
      const title = document.createElement("h3");
      const preview = document.createElement("p");
      const read = document.createElement("button");
      title.textContent = note.title;
      preview.className = "public-note-excerpt";
      preview.textContent = excerpt(note.content, 220);
      read.type = "button";
      read.className = "read-note-button";
      read.textContent = "글 전체 읽기 →";
      read.addEventListener("click", () => openNoteReader(note));
      body.append(title, preview, read);
      article.append(meta, body);
      publicList.append(article);
    });

    const requestedNote = new URLSearchParams(window.location.search).get("note");
    if (requestedNote) {
      const requested = publicNotes.find((note) => noteKey(note) === requestedNote);
      if (requested && !noteReader.open) openNoteReader(requested, false);
    }
  }

  function normalizeFallbackNotes(profile) {
    return fallbackBurritoNotes.map((note) => ({
      ...note,
      slug: note.slug || note.id,
      author_id: profile.user_id,
      published_at: note.published_at || note.created_at,
      writer_profiles: {
        display_name: profile.display_name,
        public_slug: profile.public_slug
      }
    }));
  }

  async function loadPublicData() {
    const [{ data: profileData, error: profileError }, { data: noteData, error: noteError }] = await Promise.all([
      client.from("writer_profiles").select("user_id,display_name,public_slug,slot_number,bio").order("slot_number"),
      client.from("writer_notes")
        .select("id,slug,author_id,title,content,is_public,created_at,updated_at,published_at,writer_profiles(display_name,public_slug)")
        .eq("is_public", true)
        .order("published_at", { ascending: false, nullsFirst: false })
        .limit(100)
    ]);

    const remoteProfiles = profileError ? [] : (profileData || []);
    profiles = remoteProfiles.length ? remoteProfiles : [fallbackBurritoProfile];
    if (!profiles.some((profile) => profile.slot_number === 1)) profiles.unshift(fallbackBurritoProfile);
    profiles.sort((a, b) => a.slot_number - b.slot_number);

    const burritoProfile = profiles.find((profile) => profile.slot_number === 1) || fallbackBurritoProfile;
    // 공개 글 조회가 실패해도 이미 공개된 보존본은 계속 읽을 수 있게 합니다.
    const fallbackNotes = noteError ? normalizeFallbackNotes(burritoProfile) : [];
    const remoteNotes = noteError ? [] : (noteData || []);
    publicDataUnavailable = Boolean(noteError && fallbackNotes.length === 0);
    publicDataIncomplete = Boolean(profileError || noteError);
    publicDataAlert.hidden = !publicDataIncomplete;
    publicDataMessage.textContent = noteError
      ? fallbackNotes.length
        ? `새로 올린 글을 불러오지 못했습니다. 현재 보관된 글 ${fallbackNotes.length}편만 표시하고 있습니다.`
        : "공개된 글을 불러오지 못했습니다. 잠시 후 다시 시도해주세요."
      : profileError
        ? "작가 정보를 불러오지 못했습니다. 잠시 후 다시 시도해주세요."
        : "";
    const remoteSlugs = new Set(remoteNotes.map(noteKey));
    publicNotes = [
      ...remoteNotes,
      ...fallbackNotes.filter((note) => !remoteSlugs.has(noteKey(note)))
    ].sort((a, b) => new Date(publicDate(b)) - new Date(publicDate(a)));

    const requestedAuthor = new URLSearchParams(window.location.search).get("author");
    const requestedProfile = profiles.find((profile) => profile.public_slug === requestedAuthor || profile.user_id === requestedAuthor);
    if (requestedProfile) activeAuthor = requestedProfile.user_id;
    else if (activeAuthor !== "all" && !profiles.some((profile) => profile.user_id === activeAuthor)) activeAuthor = "all";

    renderRooms();
    renderFilters();
    renderPublicNotes();
  }

  function closeEditor() {
    noteForm.hidden = true;
    noteForm.reset();
    noteForm.elements.id.value = "";
    noteCount.textContent = "0 / 5000";
    setMessage(editorNote, "공개 여부는 언제든 변경할 수 있습니다.");
  }

  function openEditor(note) {
    if (!currentProfile) return;
    noteForm.hidden = false;
    noteForm.elements.id.value = note?.id || "";
    noteForm.elements.title.value = note?.title || "";
    noteForm.elements.content.value = note?.content || "";
    noteForm.elements.visibility.value = note?.is_public ? "public" : "private";
    noteCount.textContent = `${noteForm.elements.content.value.length} / 5000`;
    setMessage(editorNote, "공개 여부는 언제든 변경할 수 있습니다.");
    noteForm.scrollIntoView({ behavior: "smooth", block: "start" });
    window.setTimeout(() => noteForm.elements.title.focus(), 350);
  }

  function renderMyNotes() {
    if (!myNotes.length) {
      emptyBox(myList, "아직 저장한 습작이 없습니다.");
      return;
    }
    myList.replaceChildren();
    myNotes.forEach((note) => {
      const article = document.createElement("article");
      article.className = "my-note";
      const visibility = document.createElement("span");
      const body = document.createElement("div");
      const title = document.createElement("h3");
      const preview = document.createElement("p");
      const actions = document.createElement("div");
      const edit = document.createElement("button");
      const remove = document.createElement("button");
      visibility.className = `visibility ${note.is_public ? "public" : ""}`;
      visibility.textContent = note.is_public ? "PUBLIC" : "PRIVATE";
      title.textContent = note.title;
      preview.textContent = excerpt(note.content, 130);
      body.append(title, preview);
      actions.className = "my-note-actions";
      edit.type = remove.type = "button";
      edit.textContent = "수정";
      remove.textContent = "삭제";
      edit.addEventListener("click", () => openEditor(note));
      remove.addEventListener("click", () => deleteNote(note));
      actions.append(edit, remove);
      article.append(visibility, body, actions);
      myList.append(article);
    });
  }

  async function loadMyNotes() {
    if (!currentProfile) return;
    const { data, error } = await client.from("writer_notes")
      .select("id,slug,title,content,is_public,created_at,updated_at,published_at")
      .eq("author_id", currentProfile.user_id)
      .order("updated_at", { ascending: false });
    if (error) {
      emptyBox(myList, "나의 습작을 불러오지 못했습니다.");
      return;
    }
    myNotes = data || [];
    renderMyNotes();
  }

  function hideStudio() {
    desiredSessionUserId = null;
    currentProfile = null;
    myNotes = [];
    closeEditor();
    sessionBox.hidden = true;
    studio.hidden = true;
    sessionName.textContent = "작가";
    writerWriteButton.firstChild.textContent = "작가 글쓰기 ";
  }

  async function applySession(session) {
    desiredSessionUserId = session?.user?.id || null;
    if (!session?.user) {
      hideStudio();
      return false;
    }
    const { data, error } = await client.from("writer_profiles")
      .select("user_id,display_name,public_slug,slot_number")
      .eq("user_id", session.user.id)
      .maybeSingle();
    if (desiredSessionUserId !== session.user.id) return false;
    if (error || !data) {
      hideStudio();
      await client.auth.signOut({ scope: "local" });
      return false;
    }
    currentProfile = data;
    sessionBox.hidden = false;
    studio.hidden = false;
    sessionName.textContent = writerDisplayName(data);
    writerWriteButton.firstChild.textContent = `${writerDisplayName(data)} 글쓰기 `;
    await loadMyNotes();
    return true;
  }

  function openWriterAccess() {
    if (currentProfile) {
      studio.hidden = false;
      openEditor();
      return;
    }
    writerCodeForm.reset();
    setMessage(writerCodeNote, "코드는 저장되지 않습니다.");
    if (!writerCodeDialog.open) writerCodeDialog.showModal();
    window.setTimeout(() => writerCodeInput.focus(), 50);
  }

  function closeWriterAccess() {
    writerCodeForm.reset();
    setMessage(writerCodeNote, "코드는 저장되지 않습니다.");
    if (writerCodeDialog.open) writerCodeDialog.close();
  }

  writerWriteButton.addEventListener("click", openWriterAccess);
  writerCodeClose.addEventListener("click", closeWriterAccess);
  writerCodeDialog.addEventListener("cancel", (event) => {
    event.preventDefault();
    closeWriterAccess();
  });
  writerCodeInput.addEventListener("input", () => {
    writerCodeInput.value = writerCodeInput.value.replace(/\D/g, "").slice(0, 4);
  });

  writerCodeForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const pin = writerCodeInput.value.trim();
    if (!/^\d{4}$/.test(pin)) {
      setMessage(writerCodeNote, "4자리 숫자 코드를 입력해주세요.", "error");
      writerCodeInput.focus();
      return;
    }

    const button = writerCodeForm.querySelector("button[type=submit]");
    button.disabled = true;
    setMessage(writerCodeNote, "작가 코드를 확인하고 있습니다.");
    try {
      const { data: loginData, error: loginError } = await client.functions.invoke("writer-pin-login", {
        body: { pin }
      });
      writerCodeInput.value = "";
      if (loginError || !loginData?.token_hash) throw new Error("writer-code-rejected");

      const { data: authData, error: authError } = await client.auth.verifyOtp({
        token_hash: loginData.token_hash,
        type: "email"
      });
      if (authError || !authData.session) throw new Error("writer-session-rejected");

      const recognized = await applySession(authData.session);
      if (!recognized) throw new Error("writer-profile-missing");
      closeWriterAccess();
      openEditor();
    } catch (_error) {
      setMessage(writerCodeNote, "코드를 확인하거나 잠시 후 다시 시도해주세요.", "error");
      writerCodeInput.focus();
    } finally {
      button.disabled = false;
    }
  });

  logoutButton.addEventListener("click", async () => {
    await client.auth.signOut({ scope: "local" });
    hideStudio();
  });
  noteReaderClose.addEventListener("click", () => closeNoteReader());
  noteReader.addEventListener("cancel", (event) => {
    event.preventDefault();
    closeNoteReader();
  });
  noteReader.addEventListener("close", () => document.body.classList.remove("is-reading-note"));
  window.addEventListener("popstate", () => {
    const requestedNote = new URLSearchParams(window.location.search).get("note");
    const note = publicNotes.find((item) => noteKey(item) === requestedNote);
    if (note) openNoteReader(note, false);
    else closeNoteReader(false);
  });
  newNoteButton.addEventListener("click", () => openEditor());
  cancelNoteButton.addEventListener("click", closeEditor);
  noteForm.elements.content.addEventListener("input", () => {
    noteCount.textContent = `${noteForm.elements.content.value.length} / 5000`;
  });

  noteForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!currentProfile) return;
    const id = noteForm.elements.id.value;
    const payload = {
      author_id: currentProfile.user_id,
      title: noteForm.elements.title.value.trim(),
      content: noteForm.elements.content.value.trim(),
      is_public: noteForm.elements.visibility.value === "public"
    };
    if (!payload.title || !payload.content) {
      setMessage(editorNote, "제목과 본문을 입력해주세요.", "error");
      return;
    }
    const save = noteForm.querySelector("button[type=submit]");
    save.disabled = true;
    setMessage(editorNote, "글을 저장하고 있습니다.");
    const result = id
      ? await client.from("writer_notes")
        .update({ title: payload.title, content: payload.content, is_public: payload.is_public })
        .eq("id", id)
        .eq("author_id", currentProfile.user_id)
      : await client.from("writer_notes").insert(payload);
    save.disabled = false;
    if (result.error) {
      setMessage(editorNote, "글을 저장하지 못했습니다. 작성한 내용은 그대로 두었습니다.", "error");
      return;
    }
    closeEditor();
    await Promise.all([loadMyNotes(), loadPublicData()]);
  });

  async function deleteNote(note) {
    if (!window.confirm(`「${note.title}」 글을 삭제할까요?`)) return;
    const { error } = await client.from("writer_notes")
      .delete()
      .eq("id", note.id)
      .eq("author_id", currentProfile.user_id);
    if (error) {
      window.alert("글을 삭제하지 못했습니다.");
      return;
    }
    await Promise.all([loadMyNotes(), loadPublicData()]);
  }

  client.auth.onAuthStateChange((_event, session) => {
    window.setTimeout(() => applySession(session), 0);
  });
  publicDataRetry.addEventListener("click", async () => {
    publicDataRetry.disabled = true;
    try {
      await loadPublicData();
    } finally {
      publicDataRetry.disabled = false;
    }
  });
  loadPublicData();
  client.auth.getSession().then(({ data }) => applySession(data.session));
})();
