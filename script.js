let currentConfig = ""; // เก็บ config ล่าสุด

// เปลี่ยนแท็บ
function showTab(tabId) {
  document.querySelectorAll(".tab").forEach(btn => btn.classList.remove("active"));
  document.querySelectorAll(".tab-content").forEach(tab => tab.classList.remove("active"));
  document.querySelector(`button[onclick="showTab('${tabId}')"]`).classList.add("active");
  document.getElementById(tabId).classList.add("active");
}

// เปิด Modal พร้อม Config
function showConfig(category, key) {
  const item = configs[category][key];
  if (item) {
    document.getElementById("configTitle").innerText = item.title;
    document.getElementById("configDesc").innerText = item.desc;
    document.getElementById("configText").innerText = item.config.trim();
    currentConfig = item.config.trim(); // เก็บ config ล่าสุด
    hljs.highlightElement(document.getElementById("configText"));
    document.getElementById("configModal").style.display = "block";
  }
}

// ปิด Modal
function closeModal() {
  document.getElementById("configModal").style.display = "none";
}

// Copy
function copyConfig() {
  if(currentConfig) {
    navigator.clipboard.writeText(currentConfig).then(() => {
      alert("✅ คัดลอก config เรียบร้อยแล้ว!");
    });
  } else {
    alert("❌ ไม่มี config ให้คัดลอก!");
  }
}

// Download
function downloadConfig() {
  if(currentConfig) {
    const title = document.getElementById("configTitle").innerText.replace(/\s+/g,'_');
    const blob = new Blob([currentConfig], { type: "text/plain" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = title + ".txt";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  } else {
    alert("❌ ไม่มี config ให้ดาวน์โหลด!");
  }
}

// Search Config
function searchConfig() {
  const input = document.getElementById("searchInput").value.toLowerCase();
  const cards = document.querySelectorAll(".card");

  cards.forEach(card => {
    const text = card.innerText.toLowerCase();
    card.style.display = text.includes(input) ? "block" : "none";
  });
}

// ปิด modal เมื่อคลิกนอกกรอบ
window.onclick = function(event) {
  const modal = document.getElementById("configModal");
  if (event.target == modal) {
    modal.style.display = "none";
  }
}

// ฟีเจอร์เข้าสู่ระบบ (ยังไม่เปิด)
function openLogin() {
  alert("ฟีเจอร์เข้าสู่ระบบยังอยู่ระหว่างการพัฒนา 🔒");
}

// สร้าง Card อัตโนมัติจาก configs.js
function createCards() {
  ['router','switch','ap'].forEach(category => {
    const container = document.getElementById(category+'-cards');
    if(!container) return;
    
    // ล้าง container ก่อน append ใหม่
    container.innerHTML = '';
    
    Object.keys(configs[category]).forEach(key => {
      const item = configs[category][key];
      const card = document.createElement('div');
      card.className = 'card success';
      card.innerHTML = `
        <h3>${item.title}</h3>
        <button onclick="showConfig('${category}','${key}')">ดูรายละเอียด</button>
      `;
      container.appendChild(card);
    });
  });
}
// เรียกตอนโหลด
createCards();
