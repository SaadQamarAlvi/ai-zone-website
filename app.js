/* ==========================================================================
   AI ZONE - Core Application & Admin Panel Logic
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
    let storeConfig = JSON.parse(localStorage.getItem("aizone_config")) || { ...DEFAULT_STORE_CONFIG };
    let aiTools = JSON.parse(localStorage.getItem("aizone_tools")) || JSON.parse(JSON.stringify(DEFAULT_AI_TOOLS));
    let orders = JSON.parse(localStorage.getItem("aizone_orders")) || [];
    let cart = [];
    let uploadedScreenshotDataUrl = "";

    function saveState() {
        localStorage.setItem("aizone_config", JSON.stringify(storeConfig));
        localStorage.setItem("aizone_tools", JSON.stringify(aiTools));
        localStorage.setItem("aizone_orders", JSON.stringify(orders));
    }

    // 1. Dark / Light Mode Toggle
    const themeToggleBtn = document.getElementById("themeToggleBtn");
    const themeIcon = document.getElementById("themeIcon");
    const themeLabel = document.getElementById("themeLabel");

    function applyTheme(theme) {
        if (theme === "light") {
            document.documentElement.removeAttribute("data-theme");
            if (themeIcon) themeIcon.textContent = "🌙";
            if (themeLabel) themeLabel.textContent = "Dark";
        } else {
            document.documentElement.setAttribute("data-theme", "dark");
            if (themeIcon) themeIcon.textContent = "☀️";
            if (themeLabel) themeLabel.textContent = "Light";
        }
    }

    const savedTheme = localStorage.getItem("ai_zone_theme") || "dark";
    applyTheme(savedTheme);

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener("click", () => {
            const isDark = document.documentElement.getAttribute("data-theme") === "dark";
            const nextTheme = isDark ? "light" : "dark";
            localStorage.setItem("ai_zone_theme", nextTheme);
            applyTheme(nextTheme);
        });
    }

    // 2. Top Drop & Guarantee Rotating Strip
    const dropHeadlines = [
        "⚡ TOOL DELIVERY IN 30 MINUTES AFTER PAYMENT VERIFICATION",
        "🛡️ PAYMENT CHECKED BEFORE EVERY ORDER FOR YOUR SECURITY",
        "🔄 REPLACEMENT OR REFUND IF ANY TOOL DOES NOT WORK",
        "💬 DIRECT WHATSAPP SUPPORT & OFFICIAL CHANNEL UPDATES"
    ];
    let headlineIndex = 0;
    const dropRotatingText = document.getElementById("dropRotatingText");

    if (dropRotatingText) {
        setInterval(() => {
            dropRotatingText.classList.add("fade-swap");
            setTimeout(() => {
                headlineIndex = (headlineIndex + 1) % dropHeadlines.length;
                dropRotatingText.textContent = dropHeadlines[headlineIndex];
                dropRotatingText.classList.remove("fade-swap");
            }, 350);
        }, 4000);
    }

    const countdownEl = document.getElementById("dropCountdown");
    if (countdownEl) {
        let totalSeconds = (2 * 3600) + (45 * 60) + 19;
        setInterval(() => {
            if (totalSeconds <= 0) totalSeconds = 3 * 3600;
            totalSeconds--;
            const hrs = String(Math.floor(totalSeconds / 3600)).padStart(2, "0");
            const mins = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, "0");
            const secs = String(totalSeconds % 60).padStart(2, "0");
            countdownEl.textContent = `${hrs}h : ${mins}m : ${secs}s`;
        }, 1000);
    }

    // 3. Render Contact & Bank Details
    function renderContactAndBankDetails() {
        const phoneEl = document.getElementById("displayPhone");
        if (phoneEl) {
            phoneEl.textContent = storeConfig.displayPhone;
            phoneEl.href = `tel:+${storeConfig.whatsappNumber}`;
        }

        const channelEl = document.getElementById("displayChannelLink");
        if (channelEl) channelEl.href = storeConfig.whatsappChannelUrl;

        const bankNameEl = document.getElementById("displayBankName");
        if (bankNameEl) bankNameEl.textContent = storeConfig.bankName;

        const accTitleEl = document.getElementById("displayAccountTitle");
        if (accTitleEl) accTitleEl.textContent = storeConfig.accountTitle;

        const accNumEl = document.getElementById("displayAccountNumber");
        if (accNumEl) accNumEl.textContent = storeConfig.accountNumber;

        const drawerBankEl = document.getElementById("drawerBankInfo");
        if (drawerBankEl) {
            drawerBankEl.textContent = `${storeConfig.bankName} • ${storeConfig.accountTitle} • ${storeConfig.accountNumber}`;
        }

        const directWaBtn = document.getElementById("directWaBtn");
        if (directWaBtn) {
            directWaBtn.href = `https://wa.me/${storeConfig.whatsappNumber}?text=Hi%20AI%20ZONE!%20Here%20is%20my%20payment%20screenshot.`;
        }

        const floatingWaBtn = document.getElementById("floatingWaBtn");
        if (floatingWaBtn) {
            floatingWaBtn.href = `https://wa.me/${storeConfig.whatsappNumber}?text=Hi%20AI%20ZONE!%20I%20need%20support.`;
        }
    }

    renderContactAndBankDetails();

    const copyAccBtn = document.getElementById("copyAccBtn");
    if (copyAccBtn) {
        copyAccBtn.addEventListener("click", () => {
            navigator.clipboard.writeText(storeConfig.accountNumber);
            copyAccBtn.textContent = "Copied!";
            setTimeout(() => { copyAccBtn.textContent = "Copy Account No."; }, 2000);
        });
    }

    // 4. Render Sliding Showcase & Category Grids
    function renderStorefrontTools() {
        const sliderTrack = document.getElementById("toolsImageSlider");
        if (sliderTrack) {
            const sliderItems = [...aiTools, ...aiTools];
            sliderTrack.innerHTML = sliderItems.map(tool => `
                <div class="slide-tool-card">
                    <img src="${tool.image}" alt="${tool.name}" loading="lazy">
                    <h4>${tool.name}</h4>
                    <span>Rs. ${Number(tool.price).toLocaleString()} • ${tool.categoryLabel}</span>
                </div>
            `).join("");
        }

        const categories = ["video-editing", "video-clipping", "voiceover", "seo-tools"];
        categories.forEach(cat => {
            const grid = document.getElementById(`grid-${cat}`);
            if (!grid) return;

            const filteredTools = aiTools.filter(t => t.category === cat);
            grid.innerHTML = filteredTools.map(tool => `
                <article class="tool-card">
                    <div class="tool-img-box">
                        ${tool.badge ? `<span class="sale-tag">${tool.badge}</span>` : ""}
                        <span class="warranty-badge">${tool.warranty}</span>
                        <img src="${tool.image}" alt="${tool.name}" loading="lazy">
                    </div>
                    <div class="tool-body">
                        <div class="tool-title-row">
                            <h3 class="tool-title">${tool.name}</h3>
                            <span class="sold-count-pill">${tool.soldCount} Bought</span>
                        </div>
                        <p class="tool-desc">${tool.description}</p>
                        <div class="tool-meta">
                            <span>Delivered in 30 mins after payment verification</span>
                        </div>
                        <div class="price-row">
                            <span class="old-price">Rs. ${Number(tool.oldPrice).toLocaleString()}</span>
                            <span class="current-price">Rs. ${Number(tool.price).toLocaleString()}</span>
                        </div>
                        <button class="add-cart-btn" onclick="addToCart('${tool.id}')">
                            Add to Cart
                        </button>
                    </div>
                </article>
            `).join("");
        });
    }

    renderStorefrontTools();

    // 5. Category Filter Pills
    const filterButtons = document.querySelectorAll(".pill-btn");
    const categorySections = document.querySelectorAll(".tool-category-section");

    filterButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            filterButtons.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");

            const selected = btn.getAttribute("data-filter");
            categorySections.forEach(sec => {
                if (selected === "all" || sec.getAttribute("data-category") === selected) {
                    sec.style.display = "block";
                } else {
                    sec.style.display = "none";
                }
            });
        });
    });

    // 6. Cart Drawer & Payment Screenshot Upload Logic
    const cartDrawer = document.getElementById("cartDrawer");
    const cartOverlay = document.getElementById("cartOverlay");
    const openCartBtn = document.getElementById("openCartBtn");
    const closeCartBtn = document.getElementById("closeCartBtn");

    function openCart() {
        cartDrawer.classList.add("open");
        cartOverlay.classList.add("open");
    }

    function closeCart() {
        cartDrawer.classList.remove("open");
        cartOverlay.classList.remove("open");
    }

    openCartBtn.addEventListener("click", openCart);
    closeCartBtn.addEventListener("click", closeCart);
    cartOverlay.addEventListener("click", closeCart);

    window.addToCart = function(toolId) {
        const tool = aiTools.find(t => t.id === toolId);
        if (!tool) return;
        cart.push(tool);
        updateCartUI();
        openCart();
    };

    window.removeFromCart = function(index) {
        cart.splice(index, 1);
        updateCartUI();
    };

    function updateCartUI() {
        const cartCount = document.getElementById("cartCount");
        const cartItemsContainer = document.getElementById("cartItemsContainer");
        const cartTotal = document.getElementById("cartTotal");
        const checkoutForm = document.getElementById("cartCheckoutForm");

        cartCount.textContent = cart.length;

        if (cart.length === 0) {
            cartItemsContainer.innerHTML = `<p class="empty-cart-msg">Your cart is currently empty.</p>`;
            cartTotal.textContent = "Rs. 0";
            if (checkoutForm) checkoutForm.style.display = "none";
            return;
        }

        if (checkoutForm) checkoutForm.style.display = "block";

        let total = 0;
        cartItemsContainer.innerHTML = cart.map((item, idx) => {
            total += Number(item.price);
            return `
                <div class="cart-item">
                    <div class="cart-item-info">
                        <h4>${item.name}</h4>
                        <span>Rs. ${Number(item.price).toLocaleString()}</span>
                    </div>
                    <button class="remove-item-btn" onclick="removeFromCart(${idx})">Remove</button>
                </div>
            `;
        }).join("");

        cartTotal.textContent = `Rs. ${total.toLocaleString()}`;
    }

    const screenshotInput = document.getElementById("paymentScreenshot");
    const previewBox = document.getElementById("screenshotPreviewBox");
    const previewImg = document.getElementById("screenshotPreviewImg");
    const previewName = document.getElementById("screenshotFileName");

    if (screenshotInput) {
        screenshotInput.addEventListener("change", (e) => {
            const file = e.target.files[0];
            if (!file) {
                uploadedScreenshotDataUrl = "";
                previewBox.style.display = "none";
                return;
            }
            const reader = new FileReader();
            reader.onload = function(evt) {
                uploadedScreenshotDataUrl = evt.target.result;
                previewImg.src = uploadedScreenshotDataUrl;
                previewName.textContent = file.name;
                previewBox.style.display = "flex";
            };
            reader.readAsDataURL(file);
        });
    }

    const submitOrderBtn = document.getElementById("submitOrderBtn");
    if (submitOrderBtn) {
        submitOrderBtn.addEventListener("click", () => {
            if (cart.length === 0) {
                alert("Please add at least one AI tool to your cart first.");
                return;
            }
            const customerName = document.getElementById("customerName").value.trim();
            if (!customerName) {
                alert("Please enter your Name or WhatsApp number so the admin can deliver your tool.");
                return;
            }

            const total = cart.reduce((sum, item) => sum + Number(item.price), 0);
            const newOrder = {
                id: "ORD-" + Math.floor(1000 + Math.random() * 9000),
                customer: customerName,
                items: cart.map(i => ({ id: i.id, name: i.name, price: i.price })),
                total: total,
                screenshot: uploadedScreenshotDataUrl,
                status: "Pending Payment Verification",
                createdAt: new Date().toLocaleString()
            };

            orders.unshift(newOrder);
            saveState();

            cart = [];
            uploadedScreenshotDataUrl = "";
            document.getElementById("customerName").value = "";
            if (screenshotInput) screenshotInput.value = "";
            if (previewBox) previewBox.style.display = "none";
            updateCartUI();
            closeCart();

            alert(`Order ${newOrder.id} submitted! Admin will verify your payment and deliver your tool within 30 minutes.`);
        });
    }

    const checkoutWhatsAppBtn = document.getElementById("checkoutWhatsAppBtn");
    if (checkoutWhatsAppBtn) {
        checkoutWhatsAppBtn.addEventListener("click", () => {
            if (cart.length === 0) {
                alert("Please add at least one AI tool to your cart first.");
                return;
            }

            let total = 0;
            const itemLines = cart.map((item, i) => {
                total += Number(item.price);
                return `${i + 1}. ${item.name} (Rs. ${Number(item.price).toLocaleString()})`;
            }).join("%0A");

            const message = `Hello *AI ZONE*! I want to order:%0A%0A${itemLines}%0A%0A*Total Amount:* Rs. ${total.toLocaleString()}%0A%0AI am attaching my payment screenshot for verification (30-minute delivery).`;
            const waUrl = `https://wa.me/${storeConfig.whatsappNumber}?text=${message}`;
            window.open(waUrl, "_blank");
        });
    }

    // 7. Admin Panel Logic
    const adminModalOverlay = document.getElementById("adminModalOverlay");
    const openAdminBtn = document.getElementById("openAdminBtn");
    const closeAdminBtn = document.getElementById("closeAdminBtn");
    const adminLoginBox = document.getElementById("adminLoginBox");
    const adminWorkspace = document.getElementById("adminWorkspace");
    const adminLoginSubmitBtn = document.getElementById("adminLoginSubmitBtn");

    openAdminBtn.addEventListener("click", () => {
        adminModalOverlay.classList.add("open");
    });

    closeAdminBtn.addEventListener("click", () => {
        adminModalOverlay.classList.remove("open");
    });

    adminLoginSubmitBtn.addEventListener("click", () => {
        const entered = document.getElementById("adminPasswordInput").value;
        if (entered === storeConfig.adminPassword) {
            adminLoginBox.style.display = "none";
            adminWorkspace.style.display = "block";
            renderAdminDashboard();
        } else {
            alert("Incorrect Admin Password.");
        }
    });

    const adminTabs = document.querySelectorAll(".admin-tab");
    const adminTabContents = document.querySelectorAll(".admin-tab-content");

    adminTabs.forEach(tab => {
        tab.addEventListener("click", () => {
            adminTabs.forEach(t => t.classList.remove("active"));
            tab.classList.add("active");
            const targetId = tab.getAttribute("data-tab");
            adminTabContents.forEach(c => {
                c.style.display = c.id === targetId ? "block" : "none";
            });
        });
    });

    function renderAdminDashboard() {
        const ordersListEl = document.getElementById("adminOrdersList");
        const pendingBadge = document.getElementById("pendingOrderBadge");
        const pendingCount = orders.filter(o => o.status !== "Verified & Delivered").length;
        if (pendingBadge) pendingBadge.textContent = pendingCount;

        if (orders.length === 0) {
            ordersListEl.innerHTML = `<p class="empty-cart-msg">No website orders submitted yet. Orders placed via the checkout cart will appear here for payment verification.</p>`;
        } else {
            ordersListEl.innerHTML = orders.map((ord, idx) => `
                <div class="order-card-admin">
                    <div>
                        <span class="order-status-badge ${ord.status === "Verified & Delivered" ? "status-verified" : "status-pending"}">
                            ${ord.status}
                        </span>
                        <h4>${ord.id} — ${ord.customer}</h4>
                        <p style="font-size:0.84rem; color:var(--text-secondary);">
                            Tools: ${ord.items.map(i => i.name).join(", ")} • <strong>Total: Rs. ${Number(ord.total).toLocaleString()}</strong>
                        </p>
                        <small style="color:var(--text-secondary);">${ord.createdAt}</small>
                    </div>
                    <div style="display:flex; align-items:center; gap:12px;">
                        ${ord.screenshot ? `<img src="${ord.screenshot}" class="order-proof-thumb" title="Click to view full screenshot" onclick="window.open('${ord.screenshot}', '_blank')">` : `<span style="font-size:0.76rem; color:var(--text-secondary);">Proof via WhatsApp</span>`}
                        ${ord.status !== "Verified & Delivered" ? `<button class="verify-order-btn" onclick="verifyAndDeliverOrder(${idx})">Verify Payment & Deliver</button>` : ""}
                    </div>
                </div>
            `).join("");
        }

        const pricesBody = document.getElementById("adminPricesTableBody");
        pricesBody.innerHTML = aiTools.map((tool, idx) => `
            <tr>
                <td><strong>${tool.name}</strong></td>
                <td>${tool.categoryLabel}</td>
                <td><strong>${tool.soldCount}</strong> users</td>
                <td><input type="number" class="price-edit-input" data-idx="${idx}" data-field="oldPrice" value="${tool.oldPrice}"></td>
                <td><input type="number" class="price-edit-input" data-idx="${idx}" data-field="price" value="${tool.price}"></td>
            </tr>
        `).join("");

        document.getElementById("editWhatsappNumber").value = storeConfig.whatsappNumber;
        document.getElementById("editDisplayPhone").value = storeConfig.displayPhone;
        document.getElementById("editWhatsappChannel").value = storeConfig.whatsappChannelUrl;
        document.getElementById("editBankName").value = storeConfig.bankName;
        document.getElementById("editAccountTitle").value = storeConfig.accountTitle;
        document.getElementById("editAccountNumber").value = storeConfig.accountNumber;
    }

    window.verifyAndDeliverOrder = function(orderIndex) {
        const order = orders[orderIndex];
        if (!order || order.status === "Verified & Delivered") return;

        order.status = "Verified & Delivered";
        order.items.forEach(purchasedItem => {
            const tool = aiTools.find(t => t.id === purchasedItem.id);
            if (tool) {
                tool.soldCount = Number(tool.soldCount || 0) + 1;
            }
        });

        saveState();
        renderStorefrontTools();
        renderAdminDashboard();
    };

    document.getElementById("savePricesBtn").addEventListener("click", () => {
        const inputs = document.querySelectorAll(".price-edit-input");
        inputs.forEach(input => {
            const idx = Number(input.getAttribute("data-idx"));
            const field = input.getAttribute("data-field");
            const val = Number(input.value);
            if (!isNaN(val) && val > 0) {
                aiTools[idx][field] = val;
            }
        });
        saveState();
        renderStorefrontTools();
        alert("Daily prices updated across the storefront!");
    });

    document.getElementById("saveSettingsBtn").addEventListener("click", () => {
        storeConfig.whatsappNumber = document.getElementById("editWhatsappNumber").value.trim();
        storeConfig.displayPhone = document.getElementById("editDisplayPhone").value.trim();
        storeConfig.whatsappChannelUrl = document.getElementById("editWhatsappChannel").value.trim();
        storeConfig.bankName = document.getElementById("editBankName").value.trim();
        storeConfig.accountTitle = document.getElementById("editAccountTitle").value.trim();
        storeConfig.accountNumber = document.getElementById("editAccountNumber").value.trim();

        saveState();
        renderContactAndBankDetails();
        alert("Bank & WhatsApp contact details updated!");
    });
});
