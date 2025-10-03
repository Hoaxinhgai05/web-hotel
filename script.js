// Sidebar toggle
function toggleMenu() {
  let sidebar = document.getElementById("mySidebar");
  sidebar.style.width = (sidebar.style.width === "250px") ? "0" : "250px";
}

// Guests Popup
const guestBox = document.getElementById('guestBox');
const guestsPopup = document.getElementById('guestsPopup');
const addRoomBtn = document.getElementById('addRoomBtn');
const doneBtn = document.getElementById('doneBtn');
let guestsOpen = false, roomCount = 1;

guestBox.addEventListener('click', () => {
  guestsOpen = !guestsOpen;
  guestsPopup.style.display = guestsOpen ? 'block' : 'none';
});

// Add room
addRoomBtn.addEventListener('click', () => {
  roomCount++;
  const div = document.createElement('div');
  div.className = 'room';
  div.innerHTML = `
    <div class="room-header">
      <span>Room ${roomCount}</span>
      <button class="delete-room" onclick="deleteRoom(this)">🗑</button>
    </div>
    <div class="controls">
      <div class="control">
        <label>Adults</label>
        <button class="minus">-</button>
        <span class="count">2</span>
        <button class="plus">+</button>
      </div>
      <div class="control">
        <label>Children</label>
        <button class="minus">-</button>
        <span class="count">0</span>
        <button class="plus">+</button>
      </div>
    </div>`;
  guestsPopup.insertBefore(div, addRoomBtn);
});

// Plus/Minus guest count
guestsPopup.addEventListener('click', (e) => {
  if (e.target.classList.contains('plus')) {
    const c = e.target.previousElementSibling;
    c.textContent = parseInt(c.textContent) + 1;
  } else if (e.target.classList.contains('minus')) {
    const c = e.target.nextElementSibling;
    let v = parseInt(c.textContent);
    if (v > 0) c.textContent = v - 1;
  }
});

// Done guest selection
doneBtn.addEventListener('click', () => {
  let adults = 0, children = 0;
  document.querySelectorAll('.room').forEach(r => {
    const nums = r.querySelectorAll('.count');
    adults += parseInt(nums[0].textContent);
    children += parseInt(nums[1].textContent);
  });
  guestBox.textContent = `${adults} Adults, ${children} Children`;
  guestsPopup.style.display = 'none';
  guestsOpen = false;
});

// Delete room
function deleteRoom(btn) {
  const room = btn.closest('.room');
  const rooms = document.querySelectorAll('.room');
  if (rooms.length > 1) {
    room.remove();
  } else {
    alert("You must have at least one room!");
  }
}

// ================== BILL LOGIC ==================

// =========================
// BOOKING (chọn phòng)
// =========================
function selectRoom(price, nextPage) {
  localStorage.setItem("selectedRoomPrice", price); // lưu giá phòng
  window.location.href = nextPage;                  // chuyển sang trang bill
}

// =========================
// BILL (plans / plant)
// =========================
function initBill() {
  let roomPrice = parseInt(localStorage.getItem("selectedRoomPrice")) || 0;
  let servicesPrice = 0;

  const roomDiv = document.getElementById("roomPrice");
  const servicesDiv = document.getElementById("servicesPrice");
  const totalDiv = document.getElementById("totalPrice");
  const billItemsDiv = document.getElementById("bill-items");

  // Hiển thị giá phòng
  if (roomDiv) {
    roomDiv.textContent = "Room: " + roomPrice.toLocaleString("vi-VN") + " VND";
  }

  // 🥐 Breakfast mặc định
  if (billItemsDiv) {
    let breakfast = document.createElement("p");
    breakfast.textContent = "Breakfast: Included";
    billItemsDiv.appendChild(breakfast);
  }

  if (servicesDiv) {
    servicesDiv.textContent = "Services: " + servicesPrice.toLocaleString("vi-VN") + " VND";
  }
  if (totalDiv) {
    totalDiv.textContent = "Total: " + (roomPrice + servicesPrice).toLocaleString("vi-VN") + " VND";
  }

  // Hàm thêm dịch vụ
  window.addService = function(name, price) {
    servicesPrice += price;

    if (billItemsDiv) {
      let item = document.createElement("p");
      item.textContent = `${name}: ${price.toLocaleString("vi-VN")} VND`;
      billItemsDiv.appendChild(item);
    }

    if (servicesDiv) {
      servicesDiv.textContent = "Services: " + servicesPrice.toLocaleString("vi-VN") + " VND";
    }
    if (totalDiv) {
      totalDiv.textContent = "Total: " + (roomPrice + servicesPrice).toLocaleString("vi-VN") + " VND";
    }
  };
}

// =========================
// AUTO INIT BILL nếu đang ở bill page
// =========================
document.addEventListener("DOMContentLoaded", () => {
  if (document.querySelector(".bill")) {
    initBill();
  }
});
// Khởi tạo flatpickr cho Check-in
flatpickr("#checkin", {
  dateFormat: "d/m/Y",   // dd/mm/yyyy
  defaultDate: "22/09/2025",
  allowInput: true
});

// Khởi tạo flatpickr cho Check-out
flatpickr("#checkout", {
  dateFormat: "d/m/Y",
  defaultDate: "26/09/2025",
  allowInput: true
});

// Cho click vào icon 🗓 cũng bật lịch
document.querySelectorAll(".calendar-icon").forEach(icon => {
  icon.addEventListener("click", function () {
    this.previousElementSibling._flatpickr.open();
  });
});
