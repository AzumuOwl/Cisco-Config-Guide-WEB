<?php
?>
<!DOCTYPE html>
<html lang="th">
<head>
  <meta charset="UTF-8">
  <title>Cisco Config Guide</title>
  <link rel="stylesheet" href="style.css">

  <!-- highlight.js -->
  <link rel="stylesheet" href="//cdnjs.cloudflare.com/ajax/libs/highlight.js/11.9.0/styles/atom-one-dark.min.css">
  <script src="//cdnjs.cloudflare.com/ajax/libs/highlight.js/11.9.0/highlight.min.js"></script>
</head>
<body>

<!-- Navbar -->
<header class="navbar">
  <div class="logo">Cisco Config Guide</div>
  <button class="login-btn" onclick="openLogin()">เข้าสู่ระบบ(ยังไม่เปิด)</button>
</header>

<!-- Title -->
<section class="hero">
  <h1>Cisco Config Guide</h1>
  <p>เลือกหมวดหมู่เพื่อเริ่มเรียนรู้การตั้งค่าอุปกรณ์เครือข่าย Cisco</p>
</section>

<!-- Search -->
<div class="search-box">
  <input type="text" id="searchInput" placeholder="🔍 ค้นหา Config..." onkeyup="searchConfig()">
</div>

<!-- Tabs -->
<div class="tabs">
  <button class="tab active" onclick="showTab('router')">Router</button>
  <button class="tab" onclick="showTab('switch')">Switch</button>
  <button class="tab" onclick="showTab('ap')">Access Point</button>
</div>

<!-- Config Sections -->
<div id="router" class="tab-content active">
  <h2>Router Configuration</h2>
  <div class="card-container" id="router-cards"></div>
</div>

<div id="switch" class="tab-content">
  <h2>Switch Configuration</h2>
  <div class="card-container" id="switch-cards"></div>
</div>

<div id="ap" class="tab-content">
  <h2>Access Point Configuration</h2>
  <div class="card-container" id="ap-cards"></div>
</div>

<!-- Modal -->
<div id="configModal" class="modal">
  <div class="modal-content">
    <span class="close" onclick="closeModal()">&times;</span>

    <!-- Header -->
    <div class="config-header">
      <h2 id="configTitle">หัวข้อ Config</h2>
    </div>

    <!-- Scrollable Content -->
    <div class="config-scroll">
      <pre><code id="configText" class="language-bash"></code></pre>
      <div class="config-desc">
        <p id="configDesc">คำอธิบายรายละเอียดเกี่ยวกับ Config นี้</p>
      </div>
    </div>

    <!-- Buttons -->
    <div class="modal-header">
      <button onclick="copyConfig()">📋 Copy</button>
      <button onclick="downloadConfig()">⬇ Download</button>
    </div>
  </div>
</div>

<!-- Footer -->
<footer>
  <p>Cisco Config Guide | สำหรับการศึกษาเท่านั้น</p>
</footer>

<script src="configs.js"></script>
<script src="script.js"></script>

<script>
// เรียกตอนโหลดหน้า
createCards();
hljs.highlightAll();
</script>

</body>
</html>
