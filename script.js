/* Kappu - script.js */
/* Step 0 approvals: Q1 yes. Q6, Q7, Q8, Q10 used in style.css for the floating slideshow
   (pause button toggles a class). Q16 no (no Bootstrap). All other items use fallbacks. */

document.addEventListener("DOMContentLoaded", function () {
    setupMenuToggle();
    setupSlideshowPause();
    setupBrewSwitcher();
    setupColdBrewCarousel();
    setupFaqAccordion();
    setupOrder();
});

/* ---------- A2: mobile menu ---------- */
function setupMenuToggle() {
    const toggleButton = document.querySelector(".menu-toggle");
    const siteNav = document.querySelector(".site-nav");
    if (toggleButton === null || siteNav === null) {
        return;
    }
    toggleButton.addEventListener("click", function () {
        siteNav.classList.toggle("is-open");
        if (siteNav.classList.contains("is-open")) {
            toggleButton.textContent = "Close";
        } else {
            toggleButton.textContent = "Menu";
        }
    });
}

/* ---------- hero slideshow: pause and play ---------- */
function setupSlideshowPause() {
    const slideShow = document.getElementById("floatShow");
    const slideButton = document.getElementById("slideToggle");
    if (slideShow === null || slideButton === null) {
        return;
    }
    slideButton.addEventListener("click", function () {
        slideShow.classList.toggle("is-paused");
        if (slideShow.classList.contains("is-paused")) {
            slideButton.textContent = "PLAY";
        } else {
            slideButton.textContent = "PAUSE";
        }
    });
}

/* ---------- A7: brew image switcher ---------- */
function setupBrewSwitcher() {
    const brewItems = document.querySelectorAll(".brew-item");
    const brewImage = document.getElementById("brewImage");
    if (brewItems.length === 0 || brewImage === null) {
        return;
    }
    const brewSources = [
        "./images/photo-pourover.jpg",
        "./images/photo-aeropress.jpg",
        "./images/photo-chemex.jpg",
        "./images/photo-frenchpress.jpg"
    ];
    const brewAlts = [
        "Hot water being poured from a gooseneck kettle over a pour over brewer",
        "A barista tamping ground coffee beside a grinder and espresso machine",
        "Hot water being poured from a kettle over a Chemex",
        "A French press of black coffee on a dark table"
    ];

    function showBrew(index) {
        brewImage.setAttribute("src", brewSources[index]);
        brewImage.setAttribute("alt", brewAlts[index]);
        for (const item of brewItems) {
            item.classList.remove("is-active");
        }
        brewItems[index].classList.add("is-active");
    }

    for (let i = 0; i < brewItems.length; i++) {
        brewItems[i].addEventListener("mouseover", function () {
            showBrew(i);
        });
        brewItems[i].addEventListener("click", function () {
            showBrew(i);
        });
    }
}

/* ---------- A8: cold brew carousel ---------- */
function setupColdBrewCarousel() {
    const track = document.getElementById("coldTrack");
    const pauseButton = document.getElementById("carouselToggle");
    if (track === null || pauseButton === null) {
        return;
    }
    let isPaused = false;

    pauseButton.addEventListener("click", function () {
        isPaused = !isPaused;
        if (isPaused) {
            pauseButton.textContent = "PLAY";
        } else {
            pauseButton.textContent = "PAUSE";
        }
    });

    setInterval(function () {
        if (isPaused === false) {
            track.appendChild(track.firstElementChild);
        }
    }, 3000);
}

/* ---------- A12: FAQ accordion (one open at a time) ---------- */
function setupFaqAccordion() {
    const faqButtons = document.querySelectorAll(".faq-question");
    if (faqButtons.length === 0) {
        return;
    }
    for (const button of faqButtons) {
        button.addEventListener("click", function (e) {
            const clickedButton = e.currentTarget;
            const answer = clickedButton.nextElementSibling;
            const wasHidden = answer.classList.contains("is-hidden");

            // close every answer first
            for (const otherButton of faqButtons) {
                otherButton.nextElementSibling.classList.add("is-hidden");
                otherButton.lastElementChild.textContent = "↓";
            }

            // reopen the clicked one if it was closed
            if (wasHidden) {
                answer.classList.remove("is-hidden");
                clickedButton.lastElementChild.textContent = "↑";
            }
        });
    }
}

/* ---------- order page: cart, checkout, payment, review ---------- */
function setupOrder() {
    const orderMenu = document.getElementById("orderMenu");
    if (orderMenu === null) {
        return;
    }
    const cartList = document.getElementById("cartList");
    const cartTotal = document.getElementById("cartTotal");
    const cartEmpty = document.getElementById("cartEmpty");
    const cartJump = document.getElementById("cartJump");
    const cartMessage = document.getElementById("cartMessage");
    const stepLabel = document.getElementById("stepLabel");
    const steps = [
        document.getElementById("stepCart"),
        document.getElementById("stepCheckout"),
        document.getElementById("stepPayment"),
        document.getElementById("stepReview")
    ];
    const stepNames = [
        "Step 1 of 4: Choose your drinks",
        "Step 2 of 4: Your details",
        "Step 3 of 4: Payment",
        "Step 4 of 4: Review and send"
    ];
    let cart = [];
    let paymentMethod = "";

    function showStep(number) {
        for (let i = 0; i < steps.length; i++) {
            if (i === number) {
                steps[i].classList.remove("is-hidden");
            } else {
                steps[i].classList.add("is-hidden");
            }
        }
        stepLabel.textContent = stepNames[number];
    }

    function findItem(name) {
        for (let i = 0; i < cart.length; i++) {
            if (cart[i].name === name) {
                return i;
            }
        }
        return -1;
    }

    function getTotal() {
        let total = 0;
        for (const item of cart) {
            total += item.price * item.qty;
        }
        return total;
    }

    function getCount() {
        let count = 0;
        for (const item of cart) {
            count += item.qty;
        }
        return count;
    }

    function makeButton(label, extraClass) {
        const button = document.createElement("button");
        button.setAttribute("type", "button");
        button.classList.add("qty-btn");
        button.classList.add(extraClass);
        button.textContent = label;
        return button;
    }

    function renderCart() {
        while (cartList.firstElementChild !== null) {
            cartList.firstElementChild.remove();
        }
        for (const item of cart) {
            const row = document.createElement("li");
            row.classList.add("cart-row");

            const nameSpan = document.createElement("span");
            nameSpan.textContent = item.name;
            const qtySpan = document.createElement("span");
            qtySpan.classList.add("cart-qty");
            qtySpan.textContent = item.qty;
            const lineSpan = document.createElement("span");
            lineSpan.classList.add("cart-line");
            lineSpan.textContent = `₹${item.price * item.qty}`;

            row.append(nameSpan, makeButton("-", "qty-minus"), qtySpan, makeButton("+", "qty-plus"), lineSpan);
            cartList.append(row);
        }
        if (cart.length === 0) {
            cartEmpty.classList.remove("is-hidden");
        } else {
            cartEmpty.classList.add("is-hidden");
        }
        cartTotal.textContent = `₹${getTotal()}`;
        cartJump.textContent = `View cart (${getCount()} items, ₹${getTotal()})`;
    }

    // add to cart (event delegation on the menu list)
    orderMenu.addEventListener("click", function (e) {
        const clicked = e.target;
        if (clicked.classList.contains("add-btn")) {
            const row = clicked.parentElement;
            const name = row.children[0].textContent;
            const price = parseInt(row.children[1].textContent.slice(1));
            const index = findItem(name);
            if (index === -1) {
                cart.push({ name: name, price: price, qty: 1 });
            } else {
                cart[index].qty++;
            }
            cartMessage.textContent = "";
            renderCart();
        }
    });

    // change quantity (event delegation on the cart list)
    cartList.addEventListener("click", function (e) {
        const clicked = e.target;
        const row = clicked.parentElement;
        const index = findItem(row.firstElementChild.textContent);
        if (index === -1) {
            return;
        }
        if (clicked.classList.contains("qty-plus")) {
            cart[index].qty++;
        } else if (clicked.classList.contains("qty-minus")) {
            cart[index].qty--;
            if (cart[index].qty === 0) {
                cart.splice(index, 1);
            }
        }
        renderCart();
    });

    document.getElementById("toCheckout").addEventListener("click", function () {
        if (cart.length === 0) {
            cartMessage.textContent = "Add at least one item to continue.";
        } else {
            showStep(1);
        }
    });

    document.getElementById("backToCart").addEventListener("click", function () {
        showStep(0);
    });

    // checkout validation
    const custName = document.getElementById("custName");
    const custEmail = document.getElementById("custEmail");
    const custPhone = document.getElementById("custPhone");
    const custAddress = document.getElementById("custAddress");
    const checkoutError = document.getElementById("checkoutError");

    function countDigits(text) {
        let digits = 0;
        for (const ch of text) {
            if ("0123456789".indexOf(ch) !== -1) {
                digits++;
            }
        }
        return digits;
    }

    document.getElementById("toPayment").addEventListener("click", function () {
        const name = custName.value.trim();
        const email = custEmail.value.trim();
        const phone = custPhone.value.trim();
        const address = custAddress.value.trim();
        const digits = countDigits(phone);

        if (name.length < 2) {
            checkoutError.textContent = "Please enter your full name.";
        } else if (email.indexOf("@") < 1 || email.indexOf(".") === -1 || email.indexOf(" ") !== -1) {
            checkoutError.textContent = "Please enter a valid email address.";
        } else if (digits < 10 || digits > 13) {
            checkoutError.textContent = "Please enter a phone number with 10 to 13 digits.";
        } else if (address.length < 10) {
            checkoutError.textContent = "Please enter your full delivery address.";
        } else {
            checkoutError.textContent = "";
            showStep(2);
        }
    });

    // payment choice (UPI or cash)
    const upiBox = document.getElementById("upiBox");
    const cashBox = document.getElementById("cashBox");
    const upiId = document.getElementById("upiId");
    const paymentError = document.getElementById("paymentError");

    document.getElementById("payUpi").addEventListener("click", function () {
        paymentMethod = "UPI";
        upiBox.classList.remove("is-hidden");
        cashBox.classList.add("is-hidden");
    });

    document.getElementById("payCash").addEventListener("click", function () {
        paymentMethod = "Cash";
        cashBox.classList.remove("is-hidden");
        upiBox.classList.add("is-hidden");
    });

    document.getElementById("backToCheckout").addEventListener("click", function () {
        showStep(1);
    });

    // email text: characters that need encoding inside a mailto link
    const encodeMap = {
        " ": "%20",
        "\n": "%0A",
        "&": "%26",
        "#": "%23",
        "+": "%2B",
        "?": "%3F",
        "=": "%3D",
        "%": "%25"
    };

    function encodeText(text) {
        let result = "";
        for (const ch of text) {
            if (encodeMap[ch] !== undefined) {
                result += encodeMap[ch];
            } else {
                result += ch;
            }
        }
        return result;
    }

    document.getElementById("toReview").addEventListener("click", function () {
        const upiValue = upiId.value.trim();
        if (paymentMethod === "") {
            paymentError.textContent = "Please choose UPI or cash.";
            return;
        }
        if (paymentMethod === "UPI" && (upiValue.indexOf("@") < 1 || upiValue.indexOf(" ") !== -1)) {
            paymentError.textContent = "Please enter a valid UPI ID, for example name@bank.";
            return;
        }
        paymentError.textContent = "";

        const reviewList = document.getElementById("reviewList");
        while (reviewList.firstElementChild !== null) {
            reviewList.firstElementChild.remove();
        }
        let orderLines = "";
        for (const item of cart) {
            const line = document.createElement("li");
            line.textContent = `${item.qty} x ${item.name} - ₹${item.price * item.qty}`;
            reviewList.append(line);
            orderLines += `${item.qty} x ${item.name} - Rs. ${item.price * item.qty}\n`;
        }

        let paymentText = "Payment: Cash";
        if (paymentMethod === "UPI") {
            paymentText = `Payment: UPI (${upiValue})`;
        }
        const name = custName.value.trim();
        const email = custEmail.value.trim();
        const phone = custPhone.value.trim();
        const address = custAddress.value.trim();

        document.getElementById("reviewTotal").textContent = `₹${getTotal()}`;
        document.getElementById("reviewName").textContent = `Name: ${name}`;
        document.getElementById("reviewContact").textContent = `Email: ${email} | Phone: ${phone}`;
        document.getElementById("reviewAddress").textContent = `Delivery address: ${address}`;
        document.getElementById("reviewPay").textContent = paymentText;

        const body = `New order for Kappu\n\n${orderLines}\nTotal: Rs. ${getTotal()}\n\nName: ${name}\nEmail: ${email}\nPhone: ${phone}\nDelivery address: ${address}\n${paymentText}\n`;
        const link = `mailto:okappuhsr@gmail.com?subject=${encodeText("Kappu order from " + name)}&body=${encodeText(body)}`;
        document.getElementById("mailLink").setAttribute("href", link);
        showStep(3);
    });

    document.getElementById("backToPayment").addEventListener("click", function () {
        showStep(2);
    });
}
