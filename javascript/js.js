
// CHO HTML TAI XONG MOI CHAY JAVASCRIPT
document.addEventListener("DOMContentLoaded", function () {
    initMobileMenu();
    initProjectFilter();
    initProjectDetails();
    initContactForm();
    initTheme();
    initBackToTop();
});


// 1. MENU THU GON TREN DIEN THOAI
function initMobileMenu() {
    const menu = document.getElementById("menu");
    const menuButton = document.getElementById("menuToggle");

    if (!menu || !menuButton) return;

    // Bam nut de mo hoac dong menu
    menuButton.addEventListener("click", function () {
        menu.classList.toggle("menu-open");

        if (menu.classList.contains("menu-open")) {
            menuButton.textContent = "✕";
        } else {
            menuButton.textContent = "☰";
        }
    });

    // Bam vao lien ket thi dong menu
    const links = menu.querySelectorAll("a");

    links.forEach(function (link) {
        link.addEventListener("click", function () {
            menu.classList.remove("menu-open");
            menuButton.textContent = "☰";
        });
    });
}

// 2. LOC DU AN THEO NHOM
function initProjectFilter() {
    // Lay cac nut loc
    const filterButtons = document.querySelectorAll(".duan-menu button");

    // Lay danh sach du an
    const projects = document.querySelectorAll("#duan > .duan[data-category]");

    // Lap qua tung nut loc
    filterButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            // Lay loai du an can loc
            const filter = button.dataset.filter;

            // Lap qua tung du an
            projects.forEach(function (project) {

                // Lay loai cua du an
                const category = project.dataset.category;

                // Neu chon tat ca hoac dung loai thi hien thi
                if (filter === "all" || filter === category) {
                    project.style.display = "";
                } else {
                    project.style.display = "none";
                }
            });

            // Xoa class active o tat ca cac nut
            filterButtons.forEach(function (btn) {
                btn.classList.remove("active");
            });

            // Them class active cho nut dang chon
            button.classList.add("active");
        });
    });
}


// 3. MO VA DONG CHI TIET DU AN
function initProjectDetails() {
    const modal = document.getElementById("duan-an");
    const detailButtons = document.querySelectorAll(".nut-chitiet");
    const closeButton = document.getElementById("btnDong");

    if (!modal || !closeButton) return;

    const detailArticles = modal.querySelectorAll("article");

    // An tat ca noi dung chi tiet khi moi vao trang
    detailArticles.forEach(function (article) {
        article.hidden = true;
    });

    // Bam nut xem chi tiet
    detailButtons.forEach(function (button) {
        button.addEventListener("click", function () {
            const targetId = button.dataset.target;
            const selectedArticle = document.getElementById(targetId);

            if (!selectedArticle || !modal.showModal) return;

            // An cac bai viet khac
            detailArticles.forEach(function (article) {
                article.hidden = true;
            });

            // Hien thi bai viet duoc chon
            selectedArticle.hidden = false;

            // Mo hop thoai
            modal.showModal();
        });
    });

    // Bam nut dong
    closeButton.addEventListener("click", function () {
        modal.close();
    });

    // Bam phim Escape duoc dialog ho tro mac dinh
}

// 4. KIEM TRA BIEU MAU LIEN HE
function initContactForm() {
    const form = document.getElementById("bieumaulh");

    if (!form) return;

    const nameInput = document.getElementById("ten");
    const emailInput = document.getElementById("email");
    const subjectInput = document.getElementById("chude");
    const contentInput = document.getElementById("nd");

    if (!nameInput || !emailInput ||
        !subjectInput || !contentInput) return;

    // Kiem tra ho ten
    function validateName() {
        if (nameInput.value.trim() === "") {
            alert("Vui lòng nhập họ và tên.");
            return false;
        }

        return true;
    }

    // Kiem tra email
    function validateEmail() {
        const email = emailInput.value.trim();
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {
            alert("Email không hợp lệ.");
            return false;
        }

        return true;
    }

    // Kiem tra chu de
    function validateSubject() {
        if (subjectInput.value.trim().length < 5) {
            alert("Chủ đề phải có ít nhất 5 ký tự.");
            return false;
        }

        return true;
    }

    // Kiem tra noi dung
    function validateContent() {
        if (contentInput.value.trim().length < 20) {
            alert("Nội dung phải có ít nhất 20 ký tự.");
            return false;
        }

        return true;
    }

    // Xu ly khi nhan nut gui
    form.addEventListener("submit", function (event) {
        event.preventDefault();

        const nameOK = validateName();
        const emailOK = validateEmail();
        const subjectOK = validateSubject();
        const contentOK = validateContent();

        if (nameOK && emailOK && subjectOK && contentOK) {
            alert("Dữ liệu hợp lệ! Đây là biểu mẫu mô phỏng, chưa gửi thông tin.");

            form.reset();
        }
    });
}


// 5. CHUYEN GIAO DIEN SANG VA TOI
function initTheme() {
    const themeButton = document.getElementById("themeToggle");

    if (!themeButton) return;

    // Lay giao dien da luu
    let theme = "dark";

    try {
        theme = localStorage.getItem("portfolio-theme") || "dark";
    } catch (error) {
        theme = "dark";
    }

    // Ap dung giao dien
    function applyTheme() {
        if (theme === "light") {
            document.body.classList.add("light-theme");
            themeButton.textContent = "☾";
        } else {
            document.body.classList.remove("light-theme");
            themeButton.textContent = "☀";
        }
    }

    applyTheme();

    // Bam nut de doi giao dien
    themeButton.addEventListener("click", function () {
        if (theme === "dark") {
            theme = "light";
        } else {
            theme = "dark";
        }

        applyTheme();

        try {
            localStorage.setItem("portfolio-theme", theme);
        } catch (error) {
            // Van doi giao dien du khong luu duoc
        }
    });
}


// 6. NUT QUAY VE DAU TRANG
function initBackToTop() {
    const backButton = document.getElementById("back");

    if (!backButton) return;

    backButton.addEventListener("click", function () {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}

