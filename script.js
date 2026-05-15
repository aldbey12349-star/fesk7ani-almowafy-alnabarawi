document.addEventListener('DOMContentLoaded', () => {
    const preloader = document.getElementById('preloader');
    if (preloader) {
        setTimeout(() => {
            preloader.classList.add('hidden');
        }, 1000);
    }
    
    const isOfferExpired = CONFIG.offerStatus === "منتهي";
    
    const updateOfferBanner = () => {
        const limitedOfferBanner = document.getElementById('limited-offer-banner');
        if (!limitedOfferBanner) return;
        
        if (isOfferExpired) {
            limitedOfferBanner.innerHTML = '<div style="text-align: center; padding: 30px; background: linear-gradient(135deg, rgba(255, 77, 77, 0.1) 0%, rgba(212, 175, 55, 0.1) 100%); border-radius: 10px; border: 2px solid #ff4d4d;"><h2 style="color: #ff4d4d; font-size: 2rem; margin: 0;">⏰ انتهى العرض ⏰</h2><p style="color: #d4af37; margin-top: 10px; font-size: 1.1rem;">شكراً لاهتمامك، تابعنا للعروض القادمة</p></div>';
        } else {
            limitedOfferBanner.innerHTML = '<div style="text-align: center; padding: 30px; background: linear-gradient(135deg, rgba(212, 175, 55, 0.15) 0%, rgba(255, 223, 0, 0.1) 100%); border-radius: 10px; border: 2px solid var(--gold);"><h2 style="color: var(--gold-bright); font-size: 2rem; margin: 0;">🎉 عرض محدود فقط 🎉</h2><p style="color: var(--gold); margin-top: 10px; font-size: 1.1rem;">استمتع بأفضل العروض الحصرية</p></div>';
        }
    };
    
    updateOfferBanner();
    
    let cart = JSON.parse(localStorage.getItem('mowafi_cart')) || [];
    let currentCategory = 'الكل';
    const sidebar = document.getElementById('sidebar');
    const sidebarOverlay = document.getElementById('sidebar-overlay');
    const cartDrawer = document.getElementById('cart-drawer');
    const cartOverlay = document.getElementById('cart-overlay');
    const cartCountBadge = document.getElementById('cart-count');
    const cartTrigger = document.getElementById('cart-open');
    const toast = document.getElementById('toast');
    
    const renderMenuTabs = () => {
        const tabs = document.getElementById('cat-tabs');
        if(!tabs) return;
        tabs.innerHTML = CONFIG.categories.map(cat => `
            <div class="tab-item ${cat.id === currentCategory ? 'active' : ''}" onclick="filterCategory('${cat.id}', this)">
                ${cat.name}
            </div>
        `).join('');
    };
    
    window.filterCategory = (id, el) => {
        currentCategory = id;
        document.querySelectorAll('#cat-tabs .tab-item').forEach(t => t.classList.remove('active'));
        el.classList.add('active');
        renderProducts();
    };
    
    const renderProducts = () => {
        const grid = document.getElementById('products-grid');
        if(!grid) return;
        const filtered = currentCategory === 'الكل' ? CONFIG.products : CONFIG.products.filter(p => p.category === currentCategory);
        grid.innerHTML = filtered.map(p => renderProductCard(p)).join('');
    };
    
    const renderProductCard = (p) => {
        return `
            <div class="royal-card animate__animated animate__fadeIn">
                <div class="card-img-wrap"><img src="${p.image}"></div>
                <div class="card-body">
                    <h4>${p.name}</h4>
                    <div class="weight-input-wrap">
                        <input type="number" id="weight-${p.id}" value="1" step="0.05" min="0.1" onchange="updateCardPrice(${p.id})">
                        <span style="font-size:0.8rem; color:var(--gold);">كجم</span>
                    </div>
                    <div class="card-footer">
                        <span class="price"><span id="price-val-${p.id}">${p.basePrice}</span> ج.م</span>
                        <button class="btn-add" onclick="addToCart(${p.id}, 'product')"><i class="fas fa-plus"></i></button>
                    </div>
                </div>
            </div>
        `;
    };
    
    window.updateCardPrice = (id) => {
        const p = CONFIG.products.find(x => x.id === id);
        const weight = document.getElementById(`weight-${id}`).value;
        document.getElementById(`price-val-${id}`).textContent = Math.round(p.basePrice * weight);
    };
    
    const renderCafe = () => {
        // لا نعرض الكافيه في الصفحة الرئيسية - يتم عرضها في صفحة cafe.html فقط
        // هذه الدالة موجودة للتوافقية فقط
    };
    
    // تم نقل updateCafePrice إلى cafe-script.js
    
    const renderOffers = () => {
        const grid = document.getElementById('offers-grid');
        if(!grid) return;
        grid.innerHTML = CONFIG.offers.map(p => `
            <div class="royal-card">
                <div class="card-img-wrap"><img src="${p.image}"></div>
                <div class="card-body">
                    <h4>${p.title}</h4>
                    <p style="font-size:0.8rem; opacity:0.7; margin-bottom:10px;">${p.description}</p>
                    <div class="card-footer">
                        <span class="price">${p.price} ج.م</span>
                        <button class="btn-add" onclick="addToCart(${p.id}, 'offer')"><i class="fas fa-plus"></i></button>
                    </div>
                </div>
            </div>
        `).join('');
    };
    
    window.addToCart = (id, type) => {
    if (type === 'offer' && CONFIG.offerStatus === "منتهي") {
        alert('⏰ انتهى العرض ⏰');
        return;
    }

    let item;
    let weight = 1;
    let label = "";

    if (type === 'product') {
        item = CONFIG.products.find(x => x.id === id);

        const input = document.getElementById(`weight-${id}`);
        weight = Number(input ? input.value : 1);

        if (isNaN(weight) || weight <= 0) {
            weight = 1;
        }

        label = weight + " كجم";
    }

    else if (type === 'cafe') {
        item = CONFIG.cafeProducts.find(x => x.id === id);

        const input = document.getElementById(`qty-cafe-${id}`);
        weight = Number(input ? input.value : 1);

        if (isNaN(weight) || weight <= 0) {
            weight = 1;
        }

        label = weight + " عدد";
    }

    else if (type === 'offer') {
        item = CONFIG.offers.find(x => x.id === id);
        label = "عرض";
    }

    if (!item) return;

    const cartId = type + "-" + id + "-" + label;

    const exist = cart.find(i => i.cartId === cartId);

    const unitPrice =
        type === 'product'
            ? item.basePrice * weight
            : item.price;

    if (exist) {
        exist.qty += 1;
    } else {
        cart.push({
            ...item,
            cartId: cartId,
            orderLabel: label,
            unitPrice: unitPrice,
            qty: 1
        });
    }

    saveCart();
    updateCartUI();
    showToast();
};
    
    const saveCart = () => localStorage.setItem('mowafi_cart', JSON.stringify(cart));
    
    const updateCartUI = () => {
        const list = document.getElementById('cart-items-list');
        if(!list) return;
        
        let total = 0;
        let count = 0;
        
        list.innerHTML = cart.map(item => {
            const subtotal = Math.round(item.unitPrice * item.qty);
            total += subtotal;
            count += item.qty;
            return `
                <div style="display:flex; align-items:center; padding:15px; border-bottom:1px solid rgba(212,175,55,0.2); gap:15px;">
                    <img src="${item.image}" style="width:60px; height:60px; border-radius:8px; object-fit:cover;">
                    <div style="flex:1;">
                        <h5 style="font-size:0.9rem;">${item.name || item.title}</h5>
                        <p style="font-size:0.7rem; color:var(--gold);">${item.orderLabel} × ${item.qty}</p>
                        <div style="font-weight:900; color:var(--gold);">${subtotal} ج.م</div>
                    </div>
                    <button onclick="removeItem('${item.cartId}')" style="background:none; border:none; color:#ff4d4d;"><i class="fas fa-trash"></i></button>
                </div>
            `;
        }).join('');
        
        if(document.getElementById('total-price')) document.getElementById('total-price').textContent = total + " جنيه";
        if(cartCountBadge) cartCountBadge.textContent = count;
        
        if(cartTrigger) {
            if(cart.length > 0) cartTrigger.classList.add('visible');
            else {
                cartTrigger.classList.remove('visible');
                closeCart();
            }
        }
    };
    
    window.removeItem = (id) => {
        cart = cart.filter(i => i.cartId !== id);
        saveCart();
        updateCartUI();
    };
    
    const showToast = () => {
        if(toast) {
            toast.classList.add('show');
            setTimeout(() => toast.classList.remove('show'), 2000);
        }
    };
    
    if(cartTrigger) cartTrigger.onclick = () => {
        cartDrawer.classList.add('active');
        cartOverlay.style.display = 'block';
    };
    
    const closeCart = () => {
        cartDrawer.classList.remove('active');
        cartOverlay.style.display = 'none';
    };
    
    if(document.getElementById('cart-close')) document.getElementById('cart-close').onclick = closeCart;
    if(cartOverlay) cartOverlay.onclick = closeCart;
    
    if(document.getElementById('checkout-btn')) document.getElementById('checkout-btn').onclick = () => {
        document.getElementById('checkout-modal').classList.add('active');
    };
    
    if(document.getElementById('modal-close')) document.getElementById('modal-close').onclick = () => {
        document.getElementById('checkout-modal').classList.remove('active');
    };
    
    if(document.getElementById('confirm-order')) document.getElementById('confirm-order').onclick = () => {
        const name = document.getElementById('user-name').value;
        const phone = document.getElementById('user-phone').value;
        const address = document.getElementById('user-address').value;
        
        if (!name || !phone || !address) return alert('يرجى إكمال جميع بيانات التوصيل الملكية');
        
        let total = 0;
        let itemsText = "";
        cart.forEach(i => {
            const subtotal = Math.round(i.unitPrice * i.qty);
            itemsText += "• " + (i.name || i.title) + " (" + i.orderLabel + ") × " + i.qty + " = " + subtotal + "ج\n";
            total += subtotal;
        });
        
       let invoice = 
    "👑 *فسخاني الموافي النبراوي* 👑\n" +
    "      *أصل الطعامه ف مصر  * 🐟\n" +
    "━━━━━━━━━━━━━━━━━━\n\n" +
    
    "📍 *بيانات العميل*\n" +
    "👤 *الاسم:* " + name + "\n" +
    "📞 *الهاتف:* " + phone + "\n" +
    "🏠 *العنوان:* " + address + "\n\n" +
    
    "🛒 *تفاصيل الطلب:*\n" +
    "──────────────────\n" +
    itemsText + 
    "──────────────────\n\n" +
    
    "💰 *الإجمالي النهائي:* " + total + " جنيه\n\n" +
    
    "━━━━━━━━━━━━━━━━━━\n" +
    "✨ *شكراً لثقتكم بنا.. نورتنا يا غالي!* ✨\n" +
    "🚀 *سيتم التواصل معكم لتأكيد الطلب*";
        
        window.open("https://wa.me/" + CONFIG.whatsappNumber + "?text=" + encodeURIComponent(invoice), '_blank');
        cart = [];
        saveCart();
        updateCartUI();
        document.getElementById('checkout-modal').classList.remove('active');
    };
    
    if(document.getElementById('sidebar-open')) {
        document.getElementById('sidebar-open').onclick = () => {
            sidebar.classList.add('active');
            sidebarOverlay.classList.add('active');
        };
    }
    
    window.closeSidebar = () => {
        sidebar.classList.remove('active');
        sidebarOverlay.classList.remove('active');
    };
    
    if(document.getElementById('sidebar-close')) document.getElementById('sidebar-close').onclick = closeSidebar;
    if(sidebarOverlay) sidebarOverlay.onclick = closeSidebar;
    
    if(document.getElementById('contact-wa-btn')) {
        document.getElementById('contact-wa-btn').href = "https://wa.me/" + CONFIG.whatsappNumber;
    }
    if(document.getElementById('contact-call-btn')) {
        document.getElementById('contact-call-btn').href = "tel:" + CONFIG.callNumber;
    }
    if(document.getElementById('social-facebook')) {
        document.getElementById('social-facebook').href = CONFIG.socialLinks.facebook;
    }
    if(document.getElementById('social-instagram')) {
        document.getElementById('social-instagram').href = CONFIG.socialLinks.instagram;
    }
    if(document.getElementById('social-tiktok')) {
        document.getElementById('social-tiktok').href = CONFIG.socialLinks.tiktok;
    }
    if(document.getElementById('wa-float')) {
        document.getElementById('wa-float').href = "https://wa.me/" + CONFIG.whatsappNumber;
    }
    if(document.getElementById('call-float')) {
        document.getElementById('call-float').href = "tel:" + CONFIG.callNumber;
    }
    
    const updateHero = () => {
        const heroSection = document.getElementById('hero-bg');
        if (heroSection && CONFIG.hero) {
            if (CONFIG.hero.image) {
                heroSection.style.backgroundImage = `url('${CONFIG.hero.image}')`;
            }
            const heroContent = heroSection.querySelector('.hero-content');
            if (heroContent) {
                const h2 = heroContent.querySelector('h2');
                const btn = heroContent.querySelector('.btn-royal');
                if (h2) {
                    h2.innerHTML = `${CONFIG.hero.title} <br> <span class="hero-subtext">${CONFIG.hero.subtitle}</span>`;
                }
                if (btn) {
                    btn.textContent = CONFIG.hero.buttonText;
                    btn.href = CONFIG.hero.buttonLink;
                }
            }
        }
    };

    const updateStoreInfo = () => {
        document.title = CONFIG.storeName;
        const logos = document.querySelectorAll('.royal-logo');
        logos.forEach(logo => {
            if (logo.tagName === 'H1' || logo.tagName === 'H2') {
                // Keep the span logic if needed, or just set text
                // logo.textContent = CONFIG.storeName; 
            }
        });
    };

    const updateCafeVisibility = () => {
        if (CONFIG.cafe && CONFIG.cafe.enabled === false) {
            // إخفاء روابط الكافيه من القائمة الجانبية
            const cafeLinks = document.querySelectorAll('a[href="cafe.html"]');
            cafeLinks.forEach(link => {
                if (link.tagName === 'A') {
                    link.style.display = 'none';
                }
            });
        }
    };

    const init = () => {
        updateHero();
        updateStoreInfo();
        updateCafeVisibility();
        renderMenuTabs();
        renderProducts();
        renderOffers();
        renderCafe();
        updateCartUI();
    };
    
    init();
});
