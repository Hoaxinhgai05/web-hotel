// Sidebar toggle
function toggleMenu() {
  let sidebar = document.getElementById("mySidebar");
  sidebar.style.width = (sidebar.style.width === "250px") ? "0" : "250px";
}

// Guests Popup
const guestBox = document.getElementById('guestsDisplay');
const guestsPopup = document.getElementById('guestsPopup');
const addRoomBtn = document.getElementById('addRoomBtn');
const doneBtn = document.getElementById('doneBtn');
let guestsOpen = false, roomCount = 1;

// Toggle popup khi click vào box hiển thị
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
