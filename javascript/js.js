// CHO HTML TAI XONG MOI CHAY JAVASCRIPT
document.addEventListener("DOMContentLoaded", function () {
    MenuDienthoai();
    LocDuAn();
    ChiTietDuAn();
    KiemTraBieuMau();
    DoiGiaoDien();
    VeDauTrang();
});


// 1. MENU THU GON TREN DIEN THOAI
function MenuDienthoai() {
    const menu = document.getElementById("menu");
    const nutMenu = document.getElementById("menu_dth");

    if (!menu || !nutMenu) return;

    // Bam nut de mo hoac dong menu
    nutMenu.addEventListener("click", function () {
        menu.classList.toggle("menu-open");

        if (menu.classList.contains("menu-open")) {
            nutMenu.textContent = "Đóng";
            nutMenu.classList.add("active");
        } else {
            nutMenu.textContent = "☰";
            nutMenu.classList.remove("active");
        }
    });

    // Bam vao lien ket thi dong menu
    const dsLienKet = menu.querySelectorAll("a");

    dsLienKet.forEach(function (lienKet) {
        lienKet.addEventListener("click", function () {
            menu.classList.remove("menu-open");
            nutMenu.textContent = "☰";
        });
    });
}


// 2. LOC DU AN THEO NHOM
function LocDuAn() {
    const dsNutLoc = document.querySelectorAll(".duan-menu button");
    const dsDuAn = document.querySelectorAll("#duan > .duan[data-category]");

    dsNutLoc.forEach(function (nut) {
        nut.addEventListener("click", function () {
            
            const loaiLoc = nut.dataset.filter;
            dsDuAn.forEach(function (duAn) {

                const loaiDuAn = duAn.dataset.category;

                if (loaiLoc === "all" || loaiLoc === loaiDuAn) {
                    duAn.style.display = "";
                } else {
                    duAn.style.display = "none";
                }
            });

            dsNutLoc.forEach(function (nutLoc) {
                nutLoc.classList.remove("active");
            });

            nut.classList.add("active");
        });
    });
}


// 3. MO VA DONG CHI TIET DU AN
function ChiTietDuAn() {
    const hopThoai = document.getElementById("duan-an");
    const dsNutChiTiet = document.querySelectorAll(".nut-chitiet");
    const nutDong = document.getElementById("nutDong");

    if (!hopThoai || !nutDong) return;

    const dsBaiViet = hopThoai.querySelectorAll("article");

    dsBaiViet.forEach(function (baiviet) {
        baiviet.hidden = true;
    });

    dsNutChiTiet.forEach(function (nut) {
        nut.addEventListener("click", function () {
            const idCanMo = nut.dataset.target;
            const baiDuocChon = document.getElementById(idCanMo);

            if (!baiDuocChon || !hopThoai.showModal) return;

            dsBaiviet.forEach(function (baiviet) {
                baiviet.hidden = true;
            });
            baiDuocChon.hidden = false;
            hopThoai.showModal();
        });
    });

    nutDong.addEventListener("click", function () {
        hopThoai.close();
    });
    // Bam phim Escape duoc dialog ho tro mac dinh
}




// 4. KIEM TRA BIEU MAU LIEN HE
function KiemTraBieuMau() {
    const form = document.getElementById("bieumaulh");

    if (!form) return;

    const oHoTen = document.getElementById("ten");
    const oEmail = document.getElementById("email");
    const oChuDe = document.getElementById("chude");
    const oNoiDung = document.getElementById("nd");

    if (!oHoTen || !oEmail || !oChuDe || !oNoiDung) return;

    // Kiem tra ho ten
    function kiemTraTen() {
        if (oHoTen.value.trim() === "") {
            alert("Vui lòng nhập họ và tên.");
            return false;
        }

        return true;
    }

    // Kiem tra email
    function kiemTraEmail() {
        const giaTriEmail = oEmail.value.trim();
        const mauEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!mauEmail.test(giaTriEmail)) {
            alert("Email không hợp lệ.");
            return false;
        }

        return true;
    }

    // Kiem tra chu de
    function kiemTraChuDe() {
        if (oChuDe.value.trim().length < 5) {
            alert("Chủ đề phải có ít nhất 5 ký tự.");
            return false;
        }

        return true;
    }

    // Kiem tra noi dung
    function kiemTraNoiDung() {
        if (oNoiDung.value.trim().length < 20) {
            alert("Nội dung phải có ít nhất 20 ký tự.");
            return false;
        }

        return true;
    }

    // Xu ly khi nhan nut gui
    form.addEventListener("submit", function (event) {
        event.preventDefault();

        const tenHopLe = kiemTraTen();
        const emailHopLe = kiemTraEmail();
        const chuDeHopLe = kiemTraChuDe();
        const noiDungHopLe = kiemTraNoiDung();

        if (tenHopLe && emailHopLe && chuDeHopLe && noiDungHopLe) {
            alert("Dữ liệu hợp lệ! Đây là biểu mẫu mô phỏng, chưa gửi thông tin.");

            form.reset();
        }
    });
}


// 5. CHUYEN GIAO DIEN SANG VA TOI
function DoiGiaoDien() {
    const nutGiaoDien = document.getElementById("sangtoi");

    if (!nutGiaoDien) return;

    // Lay giao dien da luu
    let giaoDien = "toi";

    try {
        giaoDien = localStorage.getItem("giaodien") || "toi";
    } catch (error) {
        giaoDien = "toi";
    }

    // Ap dung giao dien
    function apDungGiaoDien() {
        if (giaoDien === "sang") {
            document.body.classList.add("gd_sang");
            nutGiaoDien.textContent = "☾";
        } else {
            document.body.classList.remove("gd_sang");
            nutGiaoDien.textContent = "☀";
        }
    }

    apDungGiaoDien();

    // Bam nut de doi giao dien
    nutGiaoDien.addEventListener("click", function () {
        if (giaoDien === "sang") {
            giaoDien = "toi";
        } else {
            giaoDien = "sang";
        }

        apDungGiaoDien();

        try {
            localStorage.setItem("giaodien", giaoDien);
        } catch (error) {
            // Van doi giao dien du khong luu duoc
        }
    });
}


// 6. NUT QUAY VE DAU TRANG
function VeDauTrang() {
    const nutLenDau = document.getElementById("back");

    if (!nutLenDau) return;

    nutLenDau.addEventListener("click", function () {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}
