(function () {
  "use strict";

  const community = document.querySelector("[data-community]");
  if (!community) return;

  const api = window.PROCAD_CONFIG?.topluluk?.api;
  const categories = { question: "Soru", suggestion: "Öneri", bug: "Hata bildirimi" };
  const dateFormatter = new Intl.DateTimeFormat("tr-TR", { dateStyle: "medium", timeZone: "Europe/Istanbul" });
  const get = selector => community.querySelector(selector);
  const isAdmin = community.dataset.community === "admin";
  const filter = get("[data-filter]");
  const topics = get("[data-topics]");
  const listStatus = get("[data-list-status]");
  const more = get("[data-more]");
  let token = "";
  let next = null;
  let listRequest;

  function element(tag, content, className) {
    const node = document.createElement(tag);
    if (content !== undefined) node.textContent = content;
    if (className) node.className = className;
    return node;
  }

  async function request(path, { method = "GET", body, signal } = {}) {
    const headers = { Accept: "application/json" };
    if (body !== undefined) headers["Content-Type"] = "application/json";
    if (isAdmin && token) headers.Authorization = "Bearer " + token;

    const response = await fetch(api + path, {
      method, headers, signal, credentials: "omit",
      body: body === undefined ? undefined : JSON.stringify(body),
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || "İşlem tamamlanamadı. Lütfen tekrar deneyin.");
    return result;
  }

  function topicCard(topic) {
    const card = element("article", undefined, "card community-topic");
    const meta = element("p", undefined, "community-meta");
    const date = new Date(topic.created_at);
    const time = element("time", dateFormatter.format(date));
    time.dateTime = date.toISOString();
    meta.append(element("span", categories[topic.category], "community-category"), " · ", time);
    if (topic.author) meta.append(" · ", topic.author);
    if (topic.version) meta.append(" · ProCAD ", topic.version);
    card.append(meta, element("h3", topic.title), element("p", topic.body, "community-text"));

    if (isAdmin) {
      card.append(reviewForm(topic));
    } else if (topic.answer) {
      const answer = element("div", undefined, "community-answer");
      answer.append(element("h4", "ProCAD yanıtı"), element("p", topic.answer, "community-text"));
      card.append(answer);
    }
    return card;
  }

  async function loadTopics(append = false) {
    listRequest?.abort();
    const controller = new AbortController();
    listRequest = controller;
    if (!append) {
      next = null;
      topics.replaceChildren();
      more.hidden = true;
    }
    more.disabled = true;
    listStatus.textContent = "Konular yükleniyor…";
    const query = new URLSearchParams();
    if (filter.value) query.set(isAdmin ? "status" : "category", filter.value);
    if (next !== null) query.set("before", next);
    const path = isAdmin ? "/api/moderation/topics" : "/api/topics";
    try {
      const data = await request(path + "?" + query, { signal: controller.signal });
      if (controller.signal.aborted) return false;
      topics.append(...data.topics.map(topicCard));
      next = data.next;
      listStatus.textContent = topics.childElementCount ? "" : "Bu listede henüz konu yok.";
      more.textContent = "Daha fazla konu";
      more.hidden = next === null;
      return true;
    } catch (error) {
      if (controller.signal.aborted) return false;
      listStatus.textContent = error instanceof TypeError
        ? "Konular yüklenemedi. Bağlantınızı kontrol edip tekrar deneyin."
        : error.message;
      more.textContent = append ? "Daha fazla konu" : "Tekrar dene";
      more.hidden = false;
      return false;
    } finally {
      if (listRequest === controller) more.disabled = false;
    }
  }

  function reviewForm(topic) {
    const form = element("form", undefined, "community-form");
    form.method = "post";
    const fields = element("fieldset");
    const stateLabel = element("label", "Yayın durumu");
    const state = element("select");
    for (const [value, name] of Object.entries({
      pending: "İnceleme bekliyor",
      published: "Yayımla",
      rejected: "Reddet",
    })) {
      const option = element("option", name);
      option.value = value;
      state.append(option);
    }
    state.value = topic.status;
    stateLabel.append(state);
    const replyLabel = element("label", "ProCAD yanıtı (isteğe bağlı)");
    const reply = element("textarea");
    reply.rows = 4;
    reply.maxLength = 4000;
    reply.value = topic.answer || "";
    replyLabel.append(reply);
    const submit = element("button", "Kaydet", "btn btn-primary");
    submit.type = "submit";
    const feedback = element("p");
    feedback.setAttribute("role", "status");
    feedback.setAttribute("data-form-status", "");
    fields.append(stateLabel, replyLabel, submit);
    form.append(fields, feedback);
    form.addEventListener("submit", async event => {
      event.preventDefault();
      const reviewToken = token;
      fields.disabled = true;
      feedback.textContent = "Kaydediliyor…";
      try {
        await request("/api/moderation/topics/" + topic.id, {
          method: "PATCH",
          body: { status: state.value, answer: reply.value, updated_at: topic.updated_at },
        });
        if (reviewToken === token && form.isConnected && await loadTopics()) {
          get("[data-login-status]").textContent = "Konu kaydedildi.";
        }
      } catch (error) {
        feedback.textContent = error.message;
      } finally {
        fields.disabled = false;
      }
    });
    return form;
  }

  function initAdmin() {
    const login = get("[data-login]");
    const fields = login.querySelector("fieldset");
    const secret = get("[data-token]");
    const status = get("[data-login-status]");
    const logout = get("[data-logout]");
    const review = get("[data-review]");
    fields.disabled = false;
    status.textContent = "";
    login.addEventListener("submit", async event => {
      event.preventDefault();
      token = secret.value.trim();
      secret.value = "";
      fields.disabled = true;
      filter.value = "pending";
      status.textContent = "Yönetim anahtarı doğrulanıyor…";
      if (await loadTopics()) {
        review.hidden = false;
        logout.hidden = false;
        fields.hidden = true;
        status.textContent = "Yönetim oturumu açık.";
      } else {
        token = "";
        status.textContent = listStatus.textContent;
        fields.disabled = false;
        secret.focus();
      }
    });
    logout.addEventListener("click", () => {
      token = "";
      listRequest?.abort();
      topics.replaceChildren();
      review.hidden = true;
      logout.hidden = true;
      fields.hidden = false;
      fields.disabled = false;
      status.textContent = "Oturum kapatıldı.";
      secret.focus();
    });
    get("[data-refresh]").addEventListener("click", () => loadTopics());
  }

  function initPublic() {
    const form = get("[data-submission]");
    const fields = form.querySelector("fieldset");
    const status = get("[data-form-status]");
    const category = form.elements.namedItem("category");
    const version = form.elements.namedItem("version");
    function updateVersion() {
      const isBug = category.value === "bug";
      get("[data-version]").hidden = !isBug;
      version.required = isBug;
      version.disabled = !isBug;
    }
    category.addEventListener("change", updateVersion);
    fields.disabled = false;
    filter.disabled = false;
    updateVersion();
    form.addEventListener("submit", async event => {
      event.preventDefault();
      const body = Object.fromEntries(new FormData(form));
      fields.disabled = true;
      status.textContent = "Gönderiliyor…";
      try {
        await request("/api/topics", { method: "POST", body });
        form.reset();
        updateVersion();
        status.textContent = "Gönderiniz incelemeye alındı. Onaylandığında bu sayfada yayımlanacak.";
      } catch (error) {
        status.textContent = error instanceof TypeError
          ? "Gönderim tamamlanamadı. Bağlantınızı kontrol edip tekrar deneyin."
          : error.message;
      } finally {
        fields.disabled = false;
      }
    });
    loadTopics();
  }

  if (!api) {
    const status = isAdmin ? get("[data-login-status]") : listStatus;
    status.textContent = "Soru-Cevap hizmeti henüz açılmadı.";
    return;
  }
  filter.addEventListener("change", () => loadTopics());
  more.addEventListener("click", () => loadTopics(next !== null));
  if (isAdmin) initAdmin();
  else initPublic();
})();
