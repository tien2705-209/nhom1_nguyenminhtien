// DỮ LIỆU MẪU (ÍT NHẤT 3 DÒNG THEO YÊU CẦU)
const defaultData = [
    { id: 1, name: "Nguyễn Thừa An", phone: "0911223344", service: "Gym Chuyên Sâu", message: "Muốn tìm PT kèm riêng buổi sáng." },
    { id: 2, name: "Trần Thị Bích", phone: "0988776655", service: "Yoga Khôi Phục", message: "Đăng ký tập thử lớp thứ 7." },
    { id: 3, name: "Lê Hoàng Nam", phone: "0905556677", service: "Zumba Cardio", message: "Cần tư vấn gói thẻ năm." }
];

// Khởi tạo hoặc lấy dữ liệu từ localStorage
let contactList = JSON.parse(localStorage.getItem("gym_contacts"));

if (!contactList || contactList.length === 0) {
    contactList = defaultData;
    localStorage.setItem("gym_contacts", JSON.stringify(contactList));
}

// DOM Elements
const contactForm = document.getElementById("contactForm");
const dataTableBody = document.querySelector("#dataTable tbody");
const btnExport = document.getElementById("btnExport");
const btnClear = document.getElementById("btnClear");
const mobileMenu = document.getElementById("mobileMenu");
const navLinks = document.getElementById("navLinks");

// 1. Menu Responsive trên Mobile
mobileMenu.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

// Đóng menu khi bấm vào link điều hướng (trải nghiệm UX tốt hơn)
document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
    });
});

// 2. Render dữ liệu từ JSON ra Bảng HTML
function renderTable() {
    dataTableBody.innerHTML = "";
    contactList.forEach((item, index) => {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${index + 1}</td>
            <td><strong>${item.name}</strong></td>
            <td>${item.phone}</td>
            <td><span style="background: #ffe3e5; color: #ff4757; padding: 2px 8px; border-radius: 4px; font-size: 0.85rem;">${item.service}</span></td>
            <td>${item.message || '<i>Không có</i>'}</td>
        `;
        dataTableBody.appendChild(row);
    });
}

// 3. Xử lý gửi Form liên hệ (Lưu vào JSON)
contactForm.addEventListener("submit", (e) => {
    e.preventDefault(); // Ngăn load lại trang

    const name = document.getElementById("fullName").value.trim();
    const phone = document.getElementById("phoneNumber").value.trim();
    const service = document.getElementById("service").value;
    const message = document.getElementById("message").value.trim();

    // Tạo object mới
    const newContact = {
        id: Date.now(), // Unique ID
        name: name,
        phone: phone,
        service: service,
        message: message
    };

    // Đẩy vào mảng và lưu lại LocalStorage
    contactList.push(newContact);
    localStorage.setItem("gym_contacts", JSON.stringify(contactList));

    // Cập nhật giao diện
    renderTable();
    contactForm.reset();

    alert("🎉 Đăng ký thành công! Thông tin của bạn đã được lưu hệ thống JSON.");
});

// 4. Xuất file Excel bằng thư viện SheetJS (xlsx)
btnExport.addEventListener("click", () => {
    if (contactList.length === 0) {
        alert("Không có dữ liệu để xuất!");
        return;
    }

    // Định dạng lại tiêu đề cột cho file Excel đẹp mắt
    const excelData = contactList.map((item, index) => ({
        "STT": index + 1,
        "Họ và Tên": item.name,
        "Số Điện Thoại": item.phone,
        "Dịch Vụ Quan Tâm": item.service,
        "Lời Nhắn": item.message
    }));

    // Tạo bản tính (worksheet) từ mảng JSON
    const worksheet = XLSX.utils.json_to_sheet(excelData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "DanhSachLienHe");

    // Xuất file excel tên 'Danh_Sach_Dang_Ky_Gym_Yoga.xlsx'
    XLSX.writeFile(workbook, "Danh_Sach_Dang_Ky_Gym_Yoga.xlsx");
});

// 5. Xóa bộ nhớ (đưa về mảng rỗng hoặc reset)
btnClear.addEventListener("click", () => {
    if (confirm("Bạn có chắc chắn muốn xóa toàn bộ dữ liệu hiện tại không?")) {
        contactList = [];
        localStorage.setItem("gym_contacts", JSON.stringify(contactList));
        renderTable();
    }
});

// Chạy hàm render khi tải trang lần đầu
renderTable();