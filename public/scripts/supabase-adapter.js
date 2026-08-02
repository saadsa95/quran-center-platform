(() => {
  "use strict";

  const config = window.CENTER_CONFIG || {};
  const configured = Boolean(config.supabaseUrl && config.supabaseAnonKey && window.supabase?.createClient);
  const client = configured
    ? window.supabase.createClient(config.supabaseUrl, config.supabaseAnonKey, {
        auth: {
          persistSession: true,
          autoRefreshToken: true,
          detectSessionInUrl: true,
          storageKey: "quran-center-auth"
        }
      })
    : null;

  function configurationError() {
    return new Error("لم تُضبط بيانات Supabase بعد. راجع ملف SUPABASE_SETUP_AR.md أو إعدادات GitHub Actions.");
  }

  function parseBody(options = {}) {
    if (options.body === undefined || options.body === null || options.body === "") return {};
    if (typeof options.body === "string") {
      try { return JSON.parse(options.body); } catch { return {}; }
    }
    return options.body;
  }

  async function functionErrorMessage(error) {
    const context = error?.context;
    if (context && typeof context.json === "function") {
      try {
        const payload = await context.json();
        if (payload?.error) return payload.error;
      } catch {
        // تجاهل فشل قراءة الاستجابة، واستخدم رسالة المكتبة.
      }
    }
    return error?.message || "تعذر الاتصال بالخدمة السحابية";
  }

  async function invoke(path, method = "GET", body = {}) {
    if (!client) throw configurationError();
    const { data, error } = await client.functions.invoke(config.functionName || "center-api", {
      body: { path, method, body }
    });
    if (error) throw new Error(await functionErrorMessage(error));
    if (data?.error) throw new Error(data.error);
    return data || {};
  }

  async function api(path, options = {}) {
    if (!client) throw configurationError();
    const method = String(options.method || "GET").toUpperCase();
    const body = parseBody(options);

    if (path === "/api/auth/login" && method === "POST") {
      const email = String(body.email || "").trim().toLowerCase();
      const password = String(body.password || "");
      const { error } = await client.auth.signInWithPassword({ email, password });
      if (error) throw new Error("البريد الإلكتروني أو كلمة المرور غير صحيحة");
      try {
        return await invoke(path, method, {});
      } catch (error) {
        await client.auth.signOut();
        throw error;
      }
    }

    if (path === "/api/auth/logout" && method === "POST") {
      await invoke(path, method, {}).catch(() => {});
      const { error } = await client.auth.signOut();
      if (error) throw new Error(error.message);
      return { ok: true };
    }

    if (path === "/api/auth/me" && method === "GET") {
      const { data, error } = await client.auth.getSession();
      if (error || !data.session) return { user: null };
      try {
        return await invoke(path, method, {});
      } catch (invokeError) {
        await client.auth.signOut();
        throw invokeError;
      }
    }

    if (path === "/api/auth/change-password" && method === "POST") {
      const currentPassword = String(body.currentPassword || "");
      const newPassword = String(body.newPassword || "");
      if (newPassword.length < 6 || newPassword.length > 72) {
        throw new Error("كلمة المرور الجديدة يجب أن تكون بين 6 و72 حرفًا");
      }
      const { data: userData, error: userError } = await client.auth.getUser();
      if (userError || !userData.user?.email) throw new Error("انتهت جلسة الدخول");
      const { error: verifyError } = await client.auth.signInWithPassword({
        email: userData.user.email,
        password: currentPassword
      });
      if (verifyError) throw new Error("كلمة المرور الحالية غير صحيحة");
      const { error: updateError } = await client.auth.updateUser({ password: newPassword });
      if (updateError) throw new Error(updateError.message || "تعذر تغيير كلمة المرور");
      return invoke(path, method, {});
    }

    return invoke(path, method, body);
  }

  async function uploadBookPdf(bookId, file) {
    if (!client) throw configurationError();
    const maxBytes = Number(config.maxPdfBytes || 52428800);
    if (!file) throw new Error("اختر ملف PDF للكتاب.");
    const isPdf = file.type === "application/pdf" || /\.pdf$/i.test(file.name || "");
    if (!isPdf) throw new Error("يجب اختيار ملف بصيغة PDF فقط.");
    if (!file.size) throw new Error("ملف PDF فارغ.");
    if (file.size > maxBytes) throw new Error(`حجم ملف PDF يتجاوز ${Math.round(maxBytes / 1024 / 1024)} ميغابايت.`);

    const storageName = `book-${Number(bookId)}.pdf`;
    const { error } = await client.storage.from("library").upload(storageName, file, {
      contentType: "application/pdf",
      upsert: true,
      cacheControl: "3600"
    });
    if (error) throw new Error(error.message || "تعذر رفع ملف PDF");

    try {
      return await invoke(`/api/books/${Number(bookId)}/pdf`, "PUT", {
        storageName,
        fileName: file.name || "book.pdf",
        size: file.size
      });
    } catch (metadataError) {
      try {
        await client.storage.from("library").remove([storageName]);
      } catch {
        // الملف اليتيم يمكن حذفه لاحقًا من لوحة Supabase إن تعذر التنظيف الآلي.
      }
      throw metadataError;
    }
  }

  function bookDownloadUrl(book) {
    if (book?.pdf_url) return book.pdf_url;
    if (!client || !book?.pdf_storage_name) return "";
    return client.storage.from("library").getPublicUrl(book.pdf_storage_name).data.publicUrl || "";
  }

  async function downloadBackup() {
    const result = await api("/api/admin/backup");
    const blob = new Blob([JSON.stringify(result.backup || {}, null, 2)], { type: "application/json;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = result.filename || `center-backup-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    return result;
  }

  function assetUrl(relativePath) {
    return new URL(String(relativePath || "").replace(/^\/+/, ""), document.baseURI).href;
  }

  window.centerCloud = {
    configured,
    client,
    api,
    uploadBookPdf,
    bookDownloadUrl,
    downloadBackup,
    assetUrl
  };
})();
