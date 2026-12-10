<!DOCTYPE html>
<html lang="th" data-theme="dark">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>LUXE DIGITAL ATELIER | Digital Store</title>
  <link rel="stylesheet" href="style.css" />
</head>
<body>
  <header class="navbar">
    <div class="brand">
      <span class="brand-mark">✦</span>
      <span class="brand-name">LUXE ATELIER</span>
    </div>
    <nav class="nav-actions">
      <button id="musicToggle" class="pill-btn" type="button" title="Background Music">
        <span id="musicIcon">♪</span> <span data-i18n="bgm">BGM</span>
      </button>
      <button id="langToggle" class="pill-btn" type="button">EN / TH</button>
      <button id="themeToggle" class="pill-btn" type="button">☀ / ☾</button>
      <button id="libraryBtn" class="pill-btn accent-outline" type="button">
        <span data-i18n="myLibrary">คลังไฟล์ของฉัน</span> (<span id="libraryCount">0</span>)
      </button>
      <button id="authBtn" class="pill-btn primary-btn" type="button" data-i18n="login">เข้าสู่ระบบ</button>
    </nav>
  </header>

  <audio id="bgmAudio" loop preload="none">
    <source src="bgm.mp3" type="audio/mpeg" />
  </audio>

  <main class="container">
    <section class="hero">
      <p class="hero-kicker" data-i18n="heroKicker">CURATED DIGITAL ASSETS</p>
      <h1 class="hero-title" data-i18n="heroTitle">ยกระดับงานสร้างสรรค์ด้วยไฟล์ดิจิทัลระดับพรีเมียม</h1>
      <p class="hero-sub" data-i18n="heroSub">
        เลือกชมตัวอย่างผลงานจริง ชำระเงินผ่าน PromptPay พร้อมแนบสลิปตรวจสอบอัตโนมัติ และรับลิงก์ดาวน์โหลดผ่าน Google Drive ทันที
      </p>
    </section>

    <section class="catalog-section">
      <div class="section-head">
        <h2 data-i18n="catalogTitle">คอลเลกชันสินค้า</h2>
        <span class="section-note" data-i18n="catalogNote">คลิกที่สินค้าเพื่อดูวิดีโอตัวอย่างและรายละเอียด</span>
      </div>
      <div id="productGrid" class="product-grid"></div>
    </section>
  </main>

  <footer class="footer">
    <div class="footer-inner">
      <div class="footer-brand">
        <h3>✦ LUXE ATELIER</h3>
        <p data-i18n="footerDesc">สตูดิโอจำหน่ายไฟล์ดิจิทัล เทมเพลต และพรีเซ็ตคุณภาพสูง พร้อมส่งมอบผ่าน Google Drive</p>
      </div>
      <div class="footer-contact">
        <h4 data-i18n="contactTitle">ช่องทางการติดต่อร้านค้า</h4>
        <div class="social-links">
          <a href="https://instagram.com/yourshop" target="_blank" rel="noopener noreferrer" class="social-pill">
            <span>Instagram</span> · @yourshop
          </a>
          <a href="https://line.me/ti/p/~yourlineid" target="_blank" rel="noopener noreferrer" class="social-pill">
            <span>LINE Official</span> · @yourlineid
          </a>
          <a href="https://tiktok.com/@yourtiktok" target="_blank" rel="noopener noreferrer" class="social-pill">
            <span>TikTok</span> · @yourtiktok
          </a>
        </div>
      </div>
    </div>
    <div class="footer-bottom">
      <span>© 2026 LUXE ATELIER. All rights reserved.</span>
    </div>
  </footer>

  <!-- Product Preview & Checkout Modal -->
  <div id="checkoutModal" class="modal hidden" role="dialog" aria-modal="true">
    <div class="modal-backdrop" data-close="checkoutModal"></div>
    <div class="modal-card modal-lg">
      <button class="close-btn" data-close="checkoutModal" aria-label="Close">✕</button>
      <div class="checkout-layout">
        <div class="preview-pane">
          <div id="mediaContainer" class="media-frame"></div>
          <h3 id="modalProductTitle" class="modal-title"></h3>
          <p id="modalProductDesc" class="modal-desc"></p>
          <div class="price-tag">
            <span data-i18n="priceLabel">ราคา</span>: <strong id="modalProductPrice"></strong>
          </div>
        </div>

        <div class="payment-pane">
          <h4 class="pane-title" data-i18n="payTitle">ชำระเงินผ่าน PromptPay</h4>
          <p class="pane-sub" data-i18n="paySub">สแกน QR Code ด้านล่างด้วยแอปธนาคารของท่าน</p>

          <div class="qr-box">
            <img id="promptpayQrImg" src="promptpay-qr.png" alt="PromptPay QR Code" onerror="this.style.display='none'; document.getElementById('qrFallback').style.display='flex';" />
            <div id="qrFallback" class="qr-fallback" style="display:none;">
              <strong data-i18n="qrMissingTitle">กรุณาวางไฟล์ promptpay-qr.png</strong>
              <span data-i18n="qrMissingSub">วางรูป QR PromptPay จริงของร้านไว้ในโฟลเดอร์เดียวกับ index.html</span>
            </div>
            <div class="account-meta">
              <div><strong data-i18n="accNameLabel">ชื่อบัญชี:</strong> <span id="shopAccName">บจก. ลักซ์ อะเทลิเยร์ (ตัวอย่าง)</span></div>
              <div><strong data-i18n="accAmountLabel">ยอดโอน:</strong> <span id="payExactAmount" class="gold-text"></span></div>
            </div>
          </div>

          <div class="slip-upload-box">
            <label for="slipInput" class="upload-label" data-i18n="uploadSlipLabel">
              1. แนบรูปภาพสลิปโอนเงิน (บังคับก่อนรับไฟล์)
            </label>
            <input type="file" id="slipInput" accept="image/*" class="file-input" />
            <div id="slipPreviewWrap" class="slip-preview-wrap hidden">
              <img id="slipPreviewImg" alt="Slip Preview" />
            </div>

            <button id="verifySlipBtn" type="button" class="pill-btn primary-btn full-width" disabled data-i18n="verifyBtn">
              2. ตรวจสอบสลิปและยืนยันยอดเงินเข้าธนาคาร
            </button>

            <div id="verifyStatus" class="verify-status hidden"></div>

            <div id="driveDownloadBox" class="drive-box hidden">
              <p class="drive-ready-text" data-i18n="driveReady">✓ ตรวจสอบสลิปสำเร็จ! พร้อมดาวน์โหลดไฟล์ผ่าน Google Drive</p>
              <a id="driveDownloadLink" href="#" target="_blank" rel="noopener noreferrer" class="pill-btn gold-btn full-width" data-i18n="openDriveBtn">
                เปิด Google Drive เพื่อดาวน์โหลดไฟล์
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>

  <!-- Auth Modal -->
  <div id="authModal" class="modal hidden" role="dialog" aria-modal="true">
    <div class="modal-backdrop" data-close="authModal"></div>
    <div class="modal-card modal-sm">
      <button class="close-btn" data-close="authModal" aria-label="Close">✕</button>
      <h3 class="modal-title" data-i18n="authTitle">เข้าสู่ระบบสมาชิก</h3>
      <p class="modal-desc" data-i18n="authSub">บันทึกประวัติการสั่งซื้อและลิงก์ Google Drive ของคุณไว้ใช้งานได้ตลอดเวลา</p>
      <form id="authForm" class="auth-form">
        <label data-i18n="emailLabel">อีเมลหรือชื่อผู้ใช้</label>
        <input type="text" id="usernameInput" required placeholder="name@example.com" />
        <button type="submit" class="pill-btn primary-btn full-width" data-i18n="authSubmit">เข้าสู่ระบบ / สมัครใช้งาน</button>
      </form>
      <div id="loggedInPanel" class="hidden">
        <p class="logged-user"><span data-i18n="signedInAs">เข้าสู่ระบบในชื่อ:</span> <strong id="currentUserDisplay"></strong></p>
        <button id="logoutBtn" type="button" class="pill-btn full-width" data-i18n="logout">ออกจากระบบ</button>
      </div>
    </div>
  </div>

  <!-- Purchased Library Modal -->
  <div id="libraryModal" class="modal hidden" role="dialog" aria-modal="true">
    <div class="modal-backdrop" data-close="libraryModal"></div>
    <div class="modal-card modal-md">
      <button class="close-btn" data-close="libraryModal" aria-label="Close">✕</button>
      <h3 class="modal-title" data-i18n="libraryTitle">คลังไฟล์ที่สั่งซื้อแล้ว (Google Drive)</h3>
      <p class="modal-desc" data-i18n="librarySub">รายการสินค้าที่ผ่านการตรวจสอบสลิปเรียบร้อยแล้ว</p>
      <div id="libraryList" class="library-list"></div>
    </div>
  </div>

  <script src="https://cdn.jsdelivr.net/npm/jsqr@1.4.0/dist/jsQR.min.js"></script>
  <script src="script.js"></script>
</body>
</html>
