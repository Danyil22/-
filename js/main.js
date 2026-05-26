function money(n) {
    return n.toLocaleString("uk-UA") + " грн";
}

function photo(p) {
    return `
        <img src="${p.img}" data-file="${p.photo_file}" onerror="tryNextImage(this)">
    `;
}

function tryNextImage(img) {
    let file = img.getAttribute("data-file");
    let step = Number(img.getAttribute("data-step") || "0");

    let baseName = file
        .replace(".jpg", "")
        .replace(".png", "")
        .replace(".jpeg", "")
        .replace(".webp", "");

    let variants = [
        "img/" + baseName + ".jpg",
        "img/" + baseName + ".png",
        "img/" + baseName + ".jpeg",
        "img/" + baseName + ".webp",
        "img/" + baseName.replace("prynter-", "printer-") + ".jpg",
        "img/" + baseName.replace("prynter-", "printer-") + ".png",
        "img/" + baseName.replace("printer-", "prynter-") + ".jpg",
        "img/" + baseName.replace("printer-", "prynter-") + ".png"
    ];

    step = step + 1;

    if (step < variants.length) {
        img.setAttribute("data-step", step);
        img.src = variants[step];
    } else {
        img.outerHTML = `<div class="no-img">Фото немає<br>Назви файл:<br><b>${file}</b></div>`;
    }
}

function getCart() {
    return JSON.parse(localStorage.getItem("cart") || "[]");
}

function saveCart(cart) {
    localStorage.setItem("cart", JSON.stringify(cart));
    showCartCount();
}

function showCartCount() {
    let cart = getCart();
    let count = 0;

    cart.forEach(function (item) {
        count = count + item.qty;
    });

    document.querySelectorAll(".cart-count").forEach(function (el) {
        el.textContent = count;
    });
}

function addToCart(id) {
    let cart = getCart();

    let item = cart.find(function (x) {
        return x.id == id;
    });

    if (item) {
        item.qty = item.qty + 1;
    } else {
        cart.push({
            id: id,
            qty: 1
        });
    }

    saveCart(cart);
    toast("Товар додано в кошик");
}

function toast(text) {
    let box = document.querySelector(".toast");

    if (!box) {
        return;
    }

    box.textContent = text;
    box.style.display = "block";

    setTimeout(function () {
        box.style.display = "none";
    }, 1700);
}

function productCard(p) {
    return `
        <div class="product">
            <div class="stock">● є в наявності</div>

            <a class="photo" href="product.html?id=${p.id}">
                ${photo(p)}
            </a>

            <div class="stars">
                ★★★★★ <span class="review-text">Відгуки (4)</span>
            </div>

            <h3>
                <a href="product.html?id=${p.id}">${p.name}</a>
            </h3>

            <div class="old">${money(p.old)}</div>
            <div class="price">${money(p.price)}</div>

            <div class="card-buttons">
                <button onclick="addToCart(${p.id})">В кошик</button>
                <button onclick="location.href='product.html?id=${p.id}'">Деталі</button>
            </div>
        </div>
    `;
}

function header() {
    document.write(`
        <div class="top">
            <div class="container">
                <div>Пн–Чт: <b>9:00 – 17:30</b></div>
                <div>Наш шоурум: вул. Центральна 12, Київ <a href="contact.html"><b>Контакти</b></a></div>
                <div>Тел: <b>(044) 123 45 67</b></div>
            </div>
        </div>

        <div class="search-line" id="searchLine">
            <div class="container">
                <input class="search-box" id="searchInput" placeholder="Пошук товару..." oninput="searchGo()">
            </div>
        </div>

        <header class="header">
            <div class="container">
                <a class="logo" href="index.html"><img src="img/Logo.png" alt="Logo" onerror="this.outerHTML='<span>T</span>'"></a>

                <button class="menu-btn" onclick="toggleMenu()">☰</button>

                <nav class="nav" id="mainMenu">
                    <div class="menu-item">
                        <a href="catalog.html?cat=Ноутбуки">Ноутбуки</a>

                        <div class="mega">
                            <div>
                                <a href="catalog.html?cat=Ноутбуки">Для навчання</a>
                                <a href="catalog.html?cat=Ноутбуки">Ігрові ноутбуки</a>
                                <a href="catalog.html?cat=Ноутбуки">Для роботи</a>
                                <a href="catalog.html?cat=Ноутбуки">Бюджетні</a>
                            </div>

                            <div>
                                <a href="catalog.html?cat=Ноутбуки">Acer</a>
                                <a href="catalog.html?cat=Ноутбуки">Lenovo</a>
                                <a href="catalog.html?cat=Ноутбуки">ASUS</a>
                                <a href="catalog.html?cat=Ноутбуки">HP</a>
                            </div>

                            <div class="grid" id="megaProducts"></div>
                        </div>
                    </div>

                    <a href="catalog.html?cat=Настільні ПК">Настільні ПК</a>
                    <a href="catalog.html?cat=Мережа">Мережа</a>
                    <a href="catalog.html?cat=Принтери">Принтери</a>
                    <a href="catalog.html?cat=Комплектуючі">Комплектуючі</a>
                    <a href="catalog.html">Всі товари</a>
                    <a href="about.html">Про нас</a>
                    <a href="terms.html">FAQ</a>
                    <a class="deal" href="catalog.html">Акції</a>
                </nav>

                <div class="icons">
                    <button onclick="toggleSearch()">🔍</button>
                    <a href="cart.html">🛒<span class="cart-count">0</span></a>
                    <a href="login.html">👤</a>
                </div>
            </div>
        </header>
    `);
}

function footer() {
    document.write(`
        <section class="benefits">
            <div class="container benefit-grid">
                <div>
                    <div class="circle"><img src="img/Support.png" alt="Support"></div>
                    <h3>Підтримка</h3>
                    <p>Гарантія до 3 років і допомога після покупки.</p>
                </div>

                <div>
                    <div class="circle"><img src="img/Account.png" alt="Account"></div>
                    <h3>Особистий кабінет</h3>
                    <p>Замовлення, адреси та список бажань.</p>
                </div>

                <div>
                    <div class="circle"><img src="img/Saving.png" alt="Saving"></div>
                    <h3>Вигідні ціни</h3>
                    <p>Акції та знижки на популярні товари.</p>
                </div>
            </div>
        </section>

        <footer class="footer">
            <div class="container">
                <div class="newsletter">
                    <div>
                        <h2>Підпишіться на новини.</h2>
                        <p>Будьте першими, хто дізнається про акції.</p>
                    </div>

                    <div>
                        <input placeholder="Ваш Email">
                        <button class="btn">Підписатися</button>
                    </div>
                </div>

                <div class="footer-cols">
                    <div>
                        <h4>Інформація</h4>
                        <a href="about.html">Про нас</a>
                        <a href="terms.html">FAQ</a>
                        <a href="contact.html">Контакти</a>
                        <a href="terms.html#delivery">Доставка</a>
                        <a href="terms.html">Повернення</a>
                    </div>

                    <div>
                        <h4>Комплектуючі</h4>
                        <a href="catalog.html?cat=Комплектуючі">Процесори</a>
                        <a href="catalog.html?cat=Комплектуючі">Відеокарти</a>
                        <a href="catalog.html?cat=Комплектуючі">SSD</a>
                        <a href="catalog.html?cat=Комплектуючі">Оперативна памʼять</a>
                    </div>

                    <div>
                        <h4>ПК</h4>
                        <a href="catalog.html?cat=Настільні ПК">Ігрові ПК</a>
                        <a href="catalog.html?cat=Настільні ПК">Офісні ПК</a>
                        <a href="catalog.html?cat=Настільні ПК">Сервери</a>
                    </div>

                    <div>
                        <h4>Ноутбуки</h4>
                        <a href="catalog.html?cat=Ноутбуки">Для навчання</a>
                        <a href="catalog.html?cat=Ноутбуки">Для роботи</a>
                        <a href="catalog.html?cat=Ноутбуки">Ігрові ноутбуки</a>
                    </div>

                    <div>
                        <h4>Адреса</h4>
                        <p>вул. Центральна 12, Київ</p>
                        <p>Тел: (044) 123 45 67</p>
                        <p>Email: shop@email.com</p>
                    </div>
                </div>

                <div class="copy">Copyright © 2026 TechnoShop</div>
            </div>
        </footer>

        <div class="toast"></div>
    `);
}

function toggleSearch() {
    let line = document.getElementById("searchLine");

    if (line.style.display == "block") {
        line.style.display = "none";
    } else {
        line.style.display = "block";
        document.getElementById("searchInput").focus();
    }
}

function searchGo() {
    let value = document.getElementById("searchInput").value.toLowerCase();

    if (value.length > 1) {
        localStorage.setItem("search", value);
        location.href = "catalog.html?search=1";
    }
}

document.addEventListener("DOMContentLoaded", function () {
    showCartCount();

    let mega = document.getElementById("megaProducts");

    if (mega) {
        mega.innerHTML = products.slice(0, 2).map(productCard).join("");
    }
});


function toggleMenu() {
    let menu = document.getElementById("mainMenu");

    if (menu.classList.contains("open")) {
        menu.classList.remove("open");
    } else {
        menu.classList.add("open");
    }
}
