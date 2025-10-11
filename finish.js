document.addEventListener("DOMContentLoaded", () => {
  initBill();
  initBookButton();
  initPaymentOptions(); // thêm hàm xử lý payment
});

function initBill() {
  const billItemsDiv = document.getElementById("bill-items");
  const roomDiv = document.getElementById("roomPrice");
  const servicesDiv = document.getElementById("servicesPrice");
  const totalDiv = document.getElementById("totalPrice");
  const totalDisplay = document.querySelector(".price-total");
  if (!billItemsDiv) return;

  const roomPrice = parseInt(localStorage.getItem("selectedRoomPrice")) || 0;
  const services = JSON.parse(localStorage.getItem("selectedServices") || "[]");
  const guestInfo = JSON.parse(localStorage.getItem("guestInfo") || "{}");
  const roomCount = guestInfo.rooms || 1;

  const roomTotal = roomPrice * roomCount;
  let serviceTotal = 0;

  billItemsDiv.innerHTML = "";
  services.forEach(s => {
    const p = document.createElement("p");
    if (s.name.toLowerCase() === "breakfast") {
      p.textContent = `Breakfast: Included`;
    } else {
      const price = s.price * s.quantity;
      serviceTotal += price;
      p.textContent = `${s.name} (${s.quantity}): ${price.toLocaleString("vi-VN")} VND`;
    }
    billItemsDiv.appendChild(p);
  });

  if (roomDiv) roomDiv.textContent = `Room: ${roomPrice} x ${roomCount} = ${roomTotal.toLocaleString("vi-VN")} VND`;
  if (servicesDiv) servicesDiv.textContent = `Services: ${serviceTotal.toLocaleString("vi-VN")} VND`;
  if (totalDiv) totalDiv.textContent = `Total: ${(roomTotal + serviceTotal).toLocaleString("vi-VN")} VND`;
  if (totalDisplay) totalDisplay.textContent = `${(roomTotal + serviceTotal).toLocaleString("vi-VN")} VND`;
}

// Xử lý hiển thị info chuyển khoản
function initPaymentOptions() {
  const paymentRadios = document.querySelectorAll('input[name="payment"]');
  const bankInfoDiv = document.querySelector(".bank-info");
  if (!paymentRadios || !bankInfoDiv) return;

  paymentRadios.forEach(radio => {
    radio.addEventListener("change", () => {
      if (radio.nextSibling.textContent.includes("Chuyển khoản") && radio.checked) {
        bankInfoDiv.style.display = "block";
      } else if (radio.checked) {
        bankInfoDiv.style.display = "none";
      }
    });
  });
}

function initBookButton() {
  const bookBtn = document.getElementById("bookNow");
  if (!bookBtn) return;

  bookBtn.addEventListener("click", (e) => {
    e.preventDefault();

    const fields = [
      document.querySelector('input[placeholder="Enter your first name"]'),
      document.querySelector('input[placeholder="Enter your last name"]'),
      document.querySelector('input[type="tel"]'),
      document.querySelector('input[type="email"]'),
      document.querySelector("select")
    ];

    let valid = true;
    fields.forEach(f => {
      if (!f.value.trim()) {
        f.style.borderColor = "red";
        valid = false;
      } else f.style.borderColor = "#ccc";
    });

    const agree = document.getElementById("agree-terms");
    if (!agree || !agree.checked) {
      alert("⚠️ Please agree to the Terms & Conditions before booking!");
      valid = false;
    }

    // kiểm tra radio payment
    const paymentChecked = document.querySelector('input[name="payment"]:checked');
    if (!paymentChecked) {
      alert("⚠️ Please select a payment method!");
      valid = false;
    }

    if (!valid) {
      return;
    }

    alert(`✅ Booking successful! Payment method: ${paymentChecked.nextSibling.textContent.trim()}`);

    // Xóa dữ liệu booking đã lưu
    localStorage.removeItem("guestInfo");
    localStorage.removeItem("selectedRoomPrice");
    localStorage.removeItem("selectedRoomType");
    localStorage.removeItem("selectedServices");

    // Có thể chuyển về trang index hoặc thank you page
    // window.location.href = "index.html";
  });
}
