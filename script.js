// ============================================================================
// 1. ตั้งค่าร้านค้า & รายการสินค้า (แก้ไขข้อมูลร้านและลิงก์ Google Drive ของคุณที่นี่)
// ============================================================================
const SHOP_CONFIG = {
  accountName: "ชื่อบัญชีร้านค้าของคุณ (เช่น บจก. ลักซ์ อะเทลิเยร์)",
  // วางไฟล์รูป QR PromptPay จริงของคุณชื่อ promptpay-qr.png ในโฟลเดอร์เดียวกับ index.html
  qrImageFile: "promptpay-qr.png",
  // หากคุณมี Backend เชื่อมต่อ API ตรวจสอบสลิปธนาคารจริง (เช่น SlipOK / EasySlip) ให้ใส่ URL ตรงนี้
  // หากปล่อยว่าง ("") ระบบจะตรวจสอบโครงสร้าง QR มาตรฐาน Bank Slip (EMVCo) จากรูปสลิปในเบราว์เซอร์ให้อัตโนมัติ
  slipVerifyApiUrl: "
verify-slip.suridsada7.workers.dev"
};

const PRODUCTS = [
  {
    id: "prod-1",
    titleTh: "Luxury Cinematic LUTs Pack (20 Presets)",
    titleEn: "Luxury Cinematic LUTs Pack (20 Presets)",
    descTh: "สูทขาว",
    descEn: "suit",
    price: 100,
    thumb: "https://media.discordapp.net/attachments/1451864162325237770/1462454940046856406/2.png?ex=6b1b610c&is=6b1a0f8c&hm=cb36652577ec78fc964fb5fb8073ffbba1a819d085e7f77937dc6b410afdfb94&format=webp&quality=lossless&width=640&height=360",
    // ใส่ไฟล์วิดีโอ .mp4 ในเครื่อง หรือลิงก์ YouTube Embed ก็ได้
    videoType: "youtube",
    videoUrl: "https://www.youtube.com/embed/aqz-KE-bpKQ",
    // ลิงก์ Google Drive สำหรับให้ลูกค้ากดดาวน์โหลดหลังแนบสลิปผ่าน
    driveUrl: "https://drive.google.com/drive/folders/1as2xr3a6e_JGsd4zOTTvQQcCOh5ev9Vp?usp=drive_link"
  },
  {
    id: "prod-2",
    titleTh: "Editorial Notion & Brand Kit Template",
    titleEn: "Editorial Notion & Brand Kit Template",
    descTh: "เทมเพลตจัดการแบรนด์และระบบร้านค้าออนไลน์ดีไซน์มินิมอลหรูหรา ปรับแต่งได้ครบทุกหน้า",
    descEn: "Minimalist luxury brand management and storefront Notion template, fully customizable.",
    price: 350,
    thumb: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=900&q=80",
    videoType: "mp4",
    videoUrl: "preview-2.mp4",
    driveUrl: "https://drive.google.com/drive/folders/YOUR_GOOGLE_DRIVE_FOLDER_ID_2"
  },
  {
    id: "prod-3",
    titleTh: "Gold Foil & Silk Motion Overlays 4K",
    titleEn: "Gold Foil & Silk Motion Overlays 4K",
    descTh: "วิดีโอพื้นหลังและเอฟเฟกต์ผ้าไหมสีทองความละเอียด 4K 60fps สำหรับงานโฆษณาและวิดีโอเปิดตัว",
    descEn: "4K 60fps gold foil and silk motion overlays for commercial videos and luxury reveals.",
    price: 420,
    thumb: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&w=900&q=80",
    videoType: "youtube",
    videoUrl: "https://www.youtube.com/embed/aqz-KE-bpKQ",
    driveUrl: "https://drive.google.com/drive/folders/YOUR_GOOGLE_DRIVE_FOLDER_ID_3"
  }
];

// ============================================================================
// 2. คำแปลภาษาไทย / อังกฤษ
// ============================================================================
const I18N = {
  th: {
    bgm: "เพลงพื้นหลัง",
    myLibrary: "คลังไฟล์ของฉัน",
    login: "เข้าสู่ระบบ",
    heroKicker: "CURATED DIGITAL ATELIER",
    heroTitle: "ยกระดับงานสร้างสรรค์ด้วยไฟล์ดิจิทัลระดับพรีเมียม",
    heroSub: "ชมตัวอย่างวิดีโอสินค้า ชำระเงินผ่าน PromptPay พร้อมแนบสลิปตรวจสอบ และรับลิงก์ดาวน์โหลดผ่าน Google Drive ทันที",
    catalogTitle: "คอลเลกชันสินค้า",
    catalogNote: "คลิกที่สินค้าเพื่อดูตัวอย่างและชำระเงิน",
    footerDesc: "สตูดิโอจำหน่ายไฟล์ดิจิทัล เทมเพลต และพรีเซ็ตคุณภาพสูง พร้อมส่งมอบผ่าน Google Drive",
    contactTitle: "ช่องทางการติดต่อร้านค้า",
    priceLabel: "ราคา",
    payTitle: "ชำระเงินผ่าน PromptPay",
    paySub: "สแกน QR Code ด้านล่างด้วยแอปธนาคารของท่าน",
    qrMissingTitle: "ไม่พบไฟล์ promptpay-qr.png",
    qrMissingSub: "กรุณาวางรูป QR PromptPay จริงของร้านไว้ในโฟลเดอร์เดียวกับ index.html",
    accNameLabel: "ชื่อบัญชี:",
    accAmountLabel: "ยอดโอน:",
    uploadSlipLabel: "1. แนบรูปภาพสลิปโอนเงิน (บังคับก่อนรับไฟล์)",
    verifyBtn: "2. ตรวจสอบสลิปและยืนยันยอดเงินเข้าธนาคาร",
    driveReady: "✓ ยืนยันสลิปเรียบร้อย! กดปุ่มด้านล่างเพื่อรับไฟล์ผ่าน Google Drive",
    openDriveBtn: "เปิด Google Drive เพื่อดาวน์โหลดไฟล์",
    authTitle: "เข้าสู่ระบบสมาชิก",
    authSub: "บันทึกประวัติการสั่งซื้อและลิงก์ Google Drive ไว้ในบัญชีของคุณ",
    emailLabel: "อีเมลหรือชื่อผู้ใช้",
    authSubmit: "เข้าสู่ระบบ",
    signedInAs: "เข้าสู่ระบบในชื่อ:",
    logout: "ออกจากระบบ",
    libraryTitle: "คลังไฟล์ที่สั่งซื้อแล้ว (Google Drive)",
    librarySub: "รายการสินค้าที่คุณแนบสลิปและยืนยันเรียบร้อยแล้ว",
    selectBtn: "ดูตัวอย่าง / สั่งซื้อ",
    ownedBadge: "ซื้อแล้ว",
    emptyLibrary: "ยังไม่มีรายการสั่งซื้อในบัญชีนี้"
  },
  en: {
    bgm: "BGM",
    myLibrary: "My Library",
    login: "Sign In",
    heroKicker: "CURATED DIGITAL ATELIER",
    heroTitle: "Elevate Your Craft with Premium Digital Assets",
    heroSub: "Preview items, pay via PromptPay with slip verification, and access your Google Drive download links immediately.",
    catalogTitle: "Product Collection",
    catalogNote: "Select an item to preview and purchase",
    footerDesc: "Digital atelier offering high-craft templates, presets, and creative assets delivered via Google Drive.",
    contactTitle: "Contact & Social Channels",
    priceLabel: "Price",
    payTitle: "Pay via PromptPay",
    paySub: "Scan the QR code below using your banking app",
    qrMissingTitle: "promptpay-qr.png not found",
    qrMissingSub: "Place your real PromptPay QR image in the same folder as index.html",
    accNameLabel: "Account:",
    accAmountLabel: "Amount:",
    uploadSlipLabel: "1. Upload Payment Slip Image (Required)",
    verifyBtn: "2. Verify Slip & Bank Transfer",
    driveReady: "✓ Slip verified! Click below to download via Google Drive",
    openDriveBtn: "Open Google Drive to Download",
    authTitle: "Member Sign In",
    authSub: "Save your purchase history and Google Drive links.",
    emailLabel: "Email or Username",
    authSubmit: "Continue",
    signedInAs: "Signed in as:",
    logout: "Sign Out",
    libraryTitle: "Purchased Files (Google Drive)",
    librarySub: "Items verified with your payment slip",
    selectBtn: "Preview & Buy",
    ownedBadge: "Owned",
    emptyLibrary: "No purchased items yet."
  }
};

// ============================================================================
// 3. สถานะของแอปพลิเคชัน
// ============================================================================
let currentLang = localStorage.getItem("luxe_lang") || "th";
let currentTheme = localStorage.getItem("luxe_theme") || "dark";
let currentUser = localStorage.getItem("luxe_user") || "";
let activeProduct = null;
let uploadedSlipFile = null;

function getStorageKey() {
  return currentUser ? `luxe_owned_${currentUser}` : "luxe_owned_guest";
}

function getOwnedIds() {
  try {
    return JSON.parse(localStorage.getItem(getStorageKey()) || "[]");
  } catch {
    return [];
  }
}

function addOwnedId(productId) {
  const owned = getOwnedIds();
  if (!owned.includes(productId)) {
    owned.push(productId);
    localStorage.setItem(getStorageKey(), JSON.stringify(owned));
  }
  updateLibraryBadge();
  renderProducts();
}

// ============================================================================
// 4. ระบบตรวจสอบสลิปโอนเงิน (อ่าน QR มาตรฐาน Bank Slip + รองรับ API ธนาคาร)
// ============================================================================
function decodeQrFromImageFile(file) {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement("canvas");
        const ctx = canvas.getContext("2d");
        canvas.width = img.width;
        canvas.height = img.height;
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        if (typeof jsQR === "function") {
          const code = jsQR(imageData.data, imageData.width, imageData.height);
          resolve(code ? code.data : null);
        } else {
          resolve(null);
        }
      };
      img.onerror = () => resolve(null);
      img.src = e.target.result;
    };
    reader.onerror = () => resolve(null);
    reader.readAsDataURL(file);
  });
}

function isValidThaiBankSlipPayload(qrPayload) {
  if (!qrPayload || typeof qrPayload !== "string") return false;
  // โครงสร้างมาตรฐาน EMVCo Mini-QR บนสลิปธนาคารในประเทศไทย (ขึ้นต้นด้วย 004100060000010103...)
  return qrPayload.startsWith("00410006") || (qrPayload.includes("00000101") && qrPayload.length >= 35);
}

function getUsedSlips() {
  try {
    return JSON.parse(localStorage.getItem("luxe_used_slip_hashes") || "[]");
  } catch {
    return [];
  }
}

function markSlipAsUsed(payload) {
  const used = getUsedSlips();
  if (!used.includes(payload)) {
    used.push(payload);
    localStorage.setItem("luxe_used_slip_hashes", JSON.stringify(used));
  }
}

async function handleVerifySlip() {
  if (!uploadedSlipFile || !activeProduct) return;

  const statusEl = document.getElementById("verifyStatus");
  const driveBox = document.getElementById("driveDownloadBox");
  const driveLink = document.getElementById("driveDownloadLink");
  const verifyBtn = document.getElementById("verifySlipBtn");

  verifyBtn.disabled = true;
  statusEl.className = "verify-status warning";
  statusEl.classList.remove("hidden");
  statusEl.textContent = currentLang === "th"
    ? "กำลังอ่านรหัส QR บนสลิปและตรวจสอบความถูกต้อง..."
    : "Reading slip QR code and verifying authenticity...";

  // 1) อ่าน QR Code จากรูปภาพสลิป
  const qrPayload = await decodeQrFromImageFile(uploadedSlipFile);

  // 2) หากร้านค้าตั้งค่า Backend API จริงไว้ (เช่น SlipOK / EasySlip) ให้ส่งไปเช็กยอดเข้าบัญชีธนาคารจริง
  if (SHOP_CONFIG.slipVerifyApiUrl) {
    try {
      const formData = new FormData();
      formData.append("file", uploadedSlipFile);
      formData.append("expectedAmount", String(activeProduct.price));
      if (qrPayload) formData.append("qrData", qrPayload);

      const res = await fetch(SHOP_CONFIG.slipVerifyApiUrl, {
        method: "POST",
        body: formData
      });
      const data = await res.json();

      if (res.ok && data.verified) {
        statusEl.className = "verify-status success";
        statusEl.textContent = currentLang === "th"
          ? `ตรวจสอบผ่านระบบธนาคารสำเร็จ! ยอดเงิน ${activeProduct.price} บาท เข้าบัญชีเรียบร้อย`
          : `Bank API verified! ${activeProduct.price} THB received.`;
        driveLink.href = activeProduct.driveUrl;
        driveBox.classList.remove("hidden");
        addOwnedId(activeProduct.id);
      } else {
        statusEl.className = "verify-status error";
        statusEl.textContent = data.message || (currentLang === "th"
          ? "ไม่พบยอดเงินเข้าบัญชีธนาคาร หรือสลิปไม่ถูกต้อง"
          : "Transfer not confirmed by bank API.");
        verifyBtn.disabled = false;
      }
      return;
    } catch (err) {
      statusEl.className = "verify-status error";
      statusEl.textContent = currentLang === "th"
        ? "ไม่สามารถเชื่อมต่อเซิร์ฟเวอร์ตรวจสอบสลิปได้ กรุณาลองใหม่"
        : "Unable to reach slip verification server.";
      verifyBtn.disabled = false;
      return;
    }
  }

  // 3) โหมด Static Web (GitHub Pages): ตรวจสอบโครงสร้าง QR ของสลิปธนาคารไทยและป้องกันการใช้สลิปซ้ำ
  if (!qrPayload || !isValidThaiBankSlipPayload(qrPayload)) {
    statusEl.className = "verify-status error";
    statusEl.textContent = currentLang === "th"
      ? "ไม่พบรหัส QR ตรวจสอบสลิปธนาคารในรูปภาพนี้ กรุณาอัปโหลดรูปสลิปโอนเงินจริงที่ชัดเจน"
      : "No valid Thai bank slip QR code detected in this image. Please upload a clear payment slip.";
    verifyBtn.disabled = false;
    return;
  }

  if (getUsedSlips().includes(qrPayload)) {
    statusEl.className = "verify-status error";
    statusEl.textContent = currentLang === "th"
      ? "สลิปนี้ถูกใช้งานไปแล้ว ไม่สามารถใช้ซ้ำได้"
      : "This payment slip has already been used.";
    verifyBtn.disabled = false;
    return;
  }

  markSlipAsUsed(qrPayload);
  statusEl.className = "verify-status success";
  statusEl.textContent = currentLang === "th"
    ? "ตรวจสอบรหัส QR สลิปธนาคารเบื้องต้นสำเร็จ (หมายเหตุ: หากต้องการเช็กยอดเงินเข้าบัญชีอัตโนมัติ 100% สามารถเชื่อมต่อ API ธนาคารในไฟล์ script.js)"
    : "Bank slip QR structure verified. (Connect a bank slip API in script.js for live account balance confirmation.)";

  driveLink.href = activeProduct.driveUrl;
  driveBox.classList.remove("hidden");
  addOwnedId(activeProduct.id);
}

// ============================================================================
// 5. การแสดงผลหน้าเว็บและ Modal
// ============================================================================
function applyTheme() {
  document.documentElement.setAttribute("data-theme", currentTheme);
  localStorage.setItem("luxe_theme", currentTheme);
}

function applyLanguage() {
  document.documentElement.setAttribute("lang", currentLang);
  localStorage.setItem("luxe_lang", currentLang);
  const dict = I18N[currentLang];
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.textContent = dict[key];
  });
  updateAuthUI();
  renderProducts();
}

function renderProducts() {
  const grid = document.getElementById("productGrid");
  const owned = getOwnedIds();
  const dict = I18N[currentLang];

  grid.innerHTML = PRODUCTS.map((item) => {
    const title = currentLang === "th" ? item.titleTh : item.titleEn;
    const desc = currentLang === "th" ? item.descTh : item.descEn;
    const isOwned = owned.includes(item.id);
    return `
      <article class="product-card">
        <div class="card-thumb">
          <img src="${item.thumb}" alt="${title}" loading="lazy" />
          ${isOwned ? `<span class="badge-owned">✓ ${dict.ownedBadge}</span>` : ""}
        </div>
        <div class="card-body">
          <h3 class="card-title">${title}</h3>
          <p class="card-desc">${desc}</p>
          <div class="card-footer">
            <span class="card-price">฿${item.price.toLocaleString()}</span>
            <button type="button" class="pill-btn primary-btn" onclick="openCheckout('${item.id}')">
              ${dict.selectBtn}
            </button>
          </div>
        </div>
      </article>
    `;
  }).join("");
}

function openCheckout(productId) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;
  activeProduct = product;
  uploadedSlipFile = null;

  const title = currentLang === "th" ? product.titleTh : product.titleEn;
  const desc = currentLang === "th" ? product.descTh : product.descEn;

  document.getElementById("modalProductTitle").textContent = title;
  document.getElementById("modalProductDesc").textContent = desc;
  document.getElementById("modalProductPrice").textContent = `฿${product.price.toLocaleString()}`;
  document.getElementById("payExactAmount").textContent = `฿${product.price.toLocaleString()}`;
  document.getElementById("shopAccName").textContent = SHOP_CONFIG.accountName;
  document.getElementById("promptpayQrImg").src = SHOP_CONFIG.qrImageFile;

  const mediaContainer = document.getElementById("mediaContainer");
  if (product.videoType === "youtube") {
    mediaContainer.innerHTML = `<iframe src="${product.videoUrl}" title="${title}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`;
  } else {
    mediaContainer.innerHTML = `<video src="${product.videoUrl}" poster="${product.thumb}" controls playsinline></video>`;
  }

  // รีเซ็ตช่องอัปโหลดสลิป
  document.getElementById("slipInput").value = "";
  document.getElementById("slipPreviewWrap").classList.add("hidden");
  document.getElementById("verifySlipBtn").disabled = true;
  document.getElementById("verifyStatus").classList.add("hidden");

  // หากเคยซื้อแล้ว ให้แสดงปุ่ม Google Drive ทันที
  const driveBox = document.getElementById("driveDownloadBox");
  const driveLink = document.getElementById("driveDownloadLink");
  if (getOwnedIds().includes(product.id)) {
    driveLink.href = product.driveUrl;
    driveBox.classList.remove("hidden");
  } else {
    driveBox.classList.add("hidden");
  }

  document.getElementById("checkoutModal").classList.remove("hidden");
}

function closeModal(id) {
  document.getElementById(id).classList.add("hidden");
  if (id === "checkoutModal") {
    document.getElementById("mediaContainer").innerHTML = "";
  }
}

function updateAuthUI() {
  const authBtn = document.getElementById("authBtn");
  const authForm = document.getElementById("authForm");
  const loggedInPanel = document.getElementById("loggedInPanel");
  const currentUserDisplay = document.getElementById("currentUserDisplay");

  if (currentUser) {
    authBtn.textContent = currentUser;
    authForm.classList.add("hidden");
    loggedInPanel.classList.remove("hidden");
    currentUserDisplay.textContent = currentUser;
  } else {
    authBtn.textContent = I18N[currentLang].login;
    authForm.classList.remove("hidden");
    loggedInPanel.classList.add("hidden");
  }
  updateLibraryBadge();
}

function updateLibraryBadge() {
  document.getElementById("libraryCount").textContent = String(getOwnedIds().length);
}

function renderLibraryModal() {
  const listEl = document.getElementById("libraryList");
  const owned = getOwnedIds();
  const dict = I18N[currentLang];

  if (!owned.length) {
    listEl.innerHTML = `<p class="modal-desc">${dict.emptyLibrary}</p>`;
    return;
  }

  listEl.innerHTML = owned.map((id) => {
    const item = PRODUCTS.find((p) => p.id === id);
    if (!item) return "";
    const title = currentLang === "th" ? item.titleTh : item.titleEn;
    return `
      <div class="library-item">
        <div>
          <strong>${title}</strong>
          <div style="font-size:0.82rem; color:var(--text-muted);">Google Drive Ready</div>
        </div>
        <a href="${item.driveUrl}" target="_blank" rel="noopener noreferrer" class="pill-btn gold-btn">
          Google Drive ↗
        </a>
      </div>
    `;
  }).join("");
}

// ============================================================================
// 6. Event Listeners
// ============================================================================
document.addEventListener("DOMContentLoaded", () => {
  applyTheme();
  applyLanguage();

  document.getElementById("themeToggle").addEventListener("click", () => {
    currentTheme = currentTheme === "dark" ? "light" : "dark";
    applyTheme();
  });

  document.getElementById("langToggle").addEventListener("click", () => {
    currentLang = currentLang === "th" ? "en" : "th";
    applyLanguage();
  });

  const bgmAudio = document.getElementById("bgmAudio");
  const musicToggle = document.getElementById("musicToggle");
  musicToggle.addEventListener("click", () => {
    if (bgmAudio.paused) {
      bgmAudio.play().then(() => {
        musicToggle.classList.add("accent-outline");
      }).catch(() => {});
    } else {
      bgmAudio.pause();
      musicToggle.classList.remove("accent-outline");
    }
  });

  document.getElementById("slipInput").addEventListener("change", (e) => {
    const file = e.target.files && e.target.files[0];
    uploadedSlipFile = file || null;
    const previewWrap = document.getElementById("slipPreviewWrap");
    const previewImg = document.getElementById("slipPreviewImg");
    const verifyBtn = document.getElementById("verifySlipBtn");

    if (file) {
      previewImg.src = URL.createObjectURL(file);
      previewWrap.classList.remove("hidden");
      verifyBtn.disabled = false;
    } else {
      previewWrap.classList.add("hidden");
      verifyBtn.disabled = true;
    }
  });

  document.getElementById("verifySlipBtn").addEventListener("click", handleVerifySlip);

  document.getElementById("authBtn").addEventListener("click", () => {
    document.getElementById("authModal").classList.remove("hidden");
  });

  document.getElementById("authForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const val = document.getElementById("usernameInput").value.trim();
    if (!val) return;
    currentUser = val;
    localStorage.setItem("luxe_user", currentUser);
    updateAuthUI();
    renderProducts();
    closeModal("authModal");
  });

  document.getElementById("logoutBtn").addEventListener("click", () => {
    currentUser = "";
    localStorage.removeItem("luxe_user");
    updateAuthUI();
    renderProducts();
    closeModal("authModal");
  });

  document.getElementById("libraryBtn").addEventListener("click", () => {
    renderLibraryModal();
    document.getElementById("libraryModal").classList.remove("hidden");
  });

  document.querySelectorAll("[data-close]").forEach((el) => {
    el.addEventListener("click", () => closeModal(el.getAttribute("data-close")));
  });
});
