document.addEventListener('DOMContentLoaded', () => {
    // ═══════════════════════════════════════════════════════════════════════════
    // التحقق من تفعيل الكافيه
    // ═══════════════════════════════════════════════════════════════════════════
    if (!CONFIG.cafe.enabled) {
        const maintenance = document.getElementById('maintenance');
        if (maintenance) {
            maintenance.style.display = 'flex';
        }
        const preloader = document.getElementById('preloader');
        if (preloader) {
            setTimeout(() => {
                preloader.classList.add('hidden');
            }, 500);
        }
        return;
    }

    const maintenance = document.getElementById('maintenance');
    if (maintenance) {
        maintenance.style.display = 'none';
    }

    // ═══════════════════════════════════════════════════════════════════════════
    // إخفاء صفحة التحميل
    // ═══════════════════════════════════════════════════════════════════════════
    const preloader = document.getElementById('preloader');
    if (preloader) {
        setTimeout(() => {
            preloader.classList.add('hidden');
        }, 1000);
    }

    // ═══════════════════════════════════════════════════════════════════════════
    // متغيرات عامة
    // ═══════════════════════════════════════════════════════════════════════════
    let cart = JSON.parse(localStorage.getItem('mowafi_cart')) || [];
    let currentCafeCategory = 'الكل';
    const sidebar = document.getElementById('sidebar');
    const sidebarOverlay = document.getElementById('sidebar-overlay');
    const cartDrawer = document.getElementById('cart-drawer');
    const cartOverlay = document.getElementById('cart-overlay');
    const cartCountBadge = document.getElementById('cart-count');
    const cartTrigger = document.getElementById('cart-open');
    const toast = document.getElementById('toast');

    // ═══════════════════════════════════════════════════════════════════════════
    // تحديث بيانات الكافيه من Config
    // ═══════════════════════════════════════════════════════════════════════════
    const updateCafeHero = () => {
        const cafeSection = document.getElementById('cafe-bg');
        if (cafeSection && CONFIG.cafe) {
            if (CONFIG.cafe.image) {
                cafeSection.style.backgroundImage = `url('${CONFIG.cafe.image}')`;
            }
            const cafeContent = cafeSection.querySelector('.hero-content');
            if (cafeContent) {
                const h2 = cafeContent.querySelector('h2');
                const p = cafeContent.querySelector('p');
                if (h2) {
                    h2.innerHTML = `${CONFIG.cafe.title} <span>${CONFIG.cafe.subtitle}</span>`;
                }
                if (p) {
                    p.textContent = CONFIG.cafe.description;
                }
            }
        }
    };

    const updateCafeSectionTitle = () => {
        const sectionTitles = document.querySelectorAll('.section-title h3');
        if (sectionTitles.length > 0 && CONFIG.cafe) {
            sectionTitles[0].textContent = CONFIG.cafe.sectionTitle;
        }
    };

    // ═══════════════════════════════════════════════════════════════════════════
    // عرض التبويبات (Tabs) للكافيه
    // ═══════════════════════════════════════════════════════════════════════════
    const renderCafeTabs = () => {
        const tabs = document.getElementById('cafe-tabs');
        if (!tabs) {
            // إنشاء عنصر التبويبات إذا لم يكن موجوداً
            const grid = document.getElementById('cafe-grid');
            if (grid && grid.parentElement) {
                const tabsDiv = document.createElement('div');
                tabsDiv.id = 'cafe-tabs';
                tabsDiv.className = 'category-tabs';
                grid.parentElement.insertBefore(tabsDiv, grid);
            }
            return renderCafeTabs();
        }
        
        tabs.innerHTML = CONFIG.cafeCategories.map(cat => `
            <div class="tab-item ${cat.id === currentCafeCategory ? 'active' : ''}" onclick="filterCafeCategory('${cat.id}', this)">
                ${cat.name}
            </div>
        `).join('');
    };

    // ═══════════════════════════════════════════════════════════════════════════
    // تصفية المنتجات حسب القسم
    // ═══════════════════════════════════════════════════════════════════════════
    window.filterCafeCategory = (id, el) => {
        currentCafeCategory = id;
        document.querySelectorAll('#cafe-tabs .tab-item').forEach(t => t.classList.remove('active'));
        el.classList.add('active');
        renderCafeProducts();
    };

    // ═══════════════════════════════════════════════════════════════════════════
    // عرض منتجات الكافيه
    // ═══════════════════════════════════════════════════════════════════════════
    const renderCafeProducts = () => {
        const grid = document.getElementById('cafe-grid');
        if (!grid) return;
        
        const filtered = currentCafeCategory === 'الكل' 
            ? CONFIG.cafeProducts 
            : CONFIG.cafeProducts.filter(p => p.category === currentCafeCategory);
        
        grid.innerHTML = filtered.map(p => `
            <div class="royal-card animate__animated animate__fadeIn">
                <div class="card-img-wrap"><img src="${p.image}" alt="${p.name}"></div>
                <div class="card-body">
                    <h4>${p.name}</h4>
                    <p style="font-size:0.8rem; opacity:0.7; margin-bottom:10px;">${p.description}</p>
                    <div class="weight-input-wrap">
                        <input type="number" id="qty-cafe-${p.id}" value="1" min="1" onchange="updateCafePrice(${p.id})">
                        <span style="font-size:0.8rem; color:var(--gold);">العدد</span>
                    </div>
                    <div class="card-footer">
                        <span class="price"><span id="cafe-price-val-${p.id}">${p.price}</span> ج.م</span>
                        <button class="btn-add" onclick="addToCart(${p.id}, 'cafe')"><i class="fas fa-plus"></i></button>
                    </div>
                </div>
            </div>
        `).join('');
    };

    // ═══════════════════════════════════════════════════════════════════════════
    // تحديث سعر المنتج عند تغيير الكمية
    // ═══════════════════════════════════════════════════════════════════════════
    window.updateCafePrice = (id) => {
        const p = CONFIG.cafeProducts.find(x => x.id === id);
        if (!p) return;
        const qty = document.getElementById(`qty-cafe-${id}`).value;
        document.getElementById(`cafe-price-val-${id}`).textContent = Math.round(p.price * qty);
    };

    // ═══════════════════════════════════════════════════════════════════════════
    // إضافة المنتج للسلة
    // ═══════════════════════════════════════════════════════════════════════════
    window.addToCart = (id, type) => {
        let item;
        let label = "";
        
        if (type === 'cafe') {
            item = CONFIG.cafeProducts.find(x => x.id === id);
            const qty = document.getElementById(`qty-cafe-${id}`).value;
            label = qty + " عدد";
        }
        
        if (!item) return;

        const cartId = type + "-" + id + "-" + label;
        const exist = cart.find(i => i.cartId === cartId);
        
        const qty = parseInt(document.getElementById(`qty-cafe-${id}`).value) || 1;

        if (exist) {
            exist.qty += qty;
        } else {
            cart.push({
                ...item,
                cartId: cartId,
                orderLabel: label,
                unitPrice: item.price,
                qty: qty
            });
        }
        
        saveCart();
        updateCartUI();
        showToast();
    };

    // ═══════════════════════════════════════════════════════════════════════════
    // حفظ السلة
    // ═══════════════════════════════════════════════════════════════════════════
    const saveCart = () => localStorage.setItem('mowafi_cart', JSON.stringify(cart));

    // ═══════════════════════════════════════════════════════════════════════════
    // تحديث واجهة السلة
    // ═══════════════════════════════════════════════════════════════════════════
    const updateCartUI = () => {
        const list = document.getElementById('cart-items-list');
        if (!list) return;
        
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
        
        if (document.getElementById('total-price')) {
            document.getElementById('total-price').textContent = total + " جنيه";
        }
        if (cartCountBadge) {
            cartCountBadge.textContent = count;
        }
        
        if (cartTrigger) {
            if (cart.length > 0) {
                cartTrigger.classList.add('visible');
            } else {
                cartTrigger.classList.remove('visible');
                closeCart();
            }
        }
    };

    // ═══════════════════════════════════════════════════════════════════════════
    // حذف عنصر من السلة
    // ═══════════════════════════════════════════════════════════════════════════
    window.removeItem = (id) => {
        cart = cart.filter(i => i.cartId !== id);
        saveCart();
        updateCartUI();
    };

    // ═══════════════════════════════════════════════════════════════════════════
    // إظهار إشعار النجاح
    // ═══════════════════════════════════════════════════════════════════════════
    const showToast = () => {
        if (toast) {
            toast.classList.add('show');
            setTimeout(() => toast.classList.remove('show'), 2000);
        }
    };

    // ═══════════════════════════════════════════════════════════════════════════
    // التعامل مع السلة
    // ═══════════════════════════════════════════════════════════════════════════
    if (cartTrigger) {
        cartTrigger.onclick = () => {
            cartDrawer.classList.add('active');
            cartOverlay.style.display = 'block';
        };
    }
    
    const closeCart = () => {
        cartDrawer.classList.remove('active');
        cartOverlay.style.display = 'none';
    };
    
    if (document.getElementById('cart-close')) {
        document.getElementById('cart-close').onclick = closeCart;
    }
    if (cartOverlay) {
        cartOverlay.onclick = closeCart;
    }

    // ═══════════════════════════════════════════════════════════════════════════
    // التعامل مع الطلب
    // ═══════════════════════════════════════════════════════════════════════════
    if (document.getElementById('checkout-btn')) {
        document.getElementById('checkout-btn').onclick = () => {
            document.getElementById('checkout-modal').classList.add('active');
        };
    }
    
    if (document.getElementById('modal-close')) {
        document.getElementById('modal-close').onclick = () => {
            document.getElementById('checkout-modal').classList.remove('active');
        };
    }
    
    if (document.getElementById('confirm-order')) {
        document.getElementById('confirm-order').onclick = () => {
            const name = document.getElementById('user-name').value;
            const phone = document.getElementById('user-phone').value;
            const address = document.getElementById('user-address').value;
            
            if (!name || !phone || !address) {
                return alert('يرجى إكمال جميع بيانات التوصيل الملكية');
            }
            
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
    }

    // ═══════════════════════════════════════════════════════════════════════════
    // التعامل مع الـ Sidebar
    // ═══════════════════════════════════════════════════════════════════════════
    if (document.getElementById('sidebar-open')) {
        document.getElementById('sidebar-open').onclick = () => {
            sidebar.classList.add('active');
            sidebarOverlay.classList.add('active');
        };
    }
    
    window.closeSidebar = () => {
        sidebar.classList.remove('active');
        sidebarOverlay.classList.remove('active');
    };
    
    if (document.getElementById('sidebar-close')) {
        document.getElementById('sidebar-close').onclick = closeSidebar;
    }
    if (sidebarOverlay) {
        sidebarOverlay.onclick = closeSidebar;
    }

    // ═══════════════════════════════════════════════════════════════════════════
    // تحديث روابط التواصل
    // ═══════════════════════════════════════════════════════════════════════════
    if (document.getElementById('contact-wa-btn')) {
        document.getElementById('contact-wa-btn').href = "https://wa.me/" + CONFIG.whatsappNumber;
    }
    if (document.getElementById('contact-call-btn')) {
        document.getElementById('contact-call-btn').href = "tel:" + CONFIG.callNumber;
    }
    if (document.getElementById('social-facebook')) {
        document.getElementById('social-facebook').href = CONFIG.socialLinks.facebook;
    }
    if (document.getElementById('social-instagram')) {
        document.getElementById('social-instagram').href = CONFIG.socialLinks.instagram;
    }
    if (document.getElementById('social-tiktok')) {
        document.getElementById('social-tiktok').href = CONFIG.socialLinks.tiktok;
    }
    if (document.getElementById('wa-float')) {
        document.getElementById('wa-float').href = "https://wa.me/" + CONFIG.whatsappNumber;
    }
    if (document.getElementById('call-float')) {
        document.getElementById('call-float').href = "tel:" + CONFIG.callNumber;
    }

    // ═══════════════════════════════════════════════════════════════════════════
    // التهيئة النهائية
    // ═══════════════════════════════════════════════════════════════════════════
    updateCafeHero();
    updateCafeSectionTitle();
    renderCafeTabs();
    renderCafeProducts();
    updateCartUI();
});
