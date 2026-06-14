/* ==================== SISTEMA COMPLETO BOHEMIA FOOD DRINKS ==================== */

// ==================== DATOS DE USUARIOS (MESERAS) ====================
const users = [
    { username: 'maria', password: 'maria123', name: 'María' },
    { username: 'ana', password: 'ana123', name: 'Ana' },
    { username: 'sofia', password: 'sofia123', name: 'Sofía' },
    { username: 'laura', password: 'laura123', name: 'Laura' },
    { username: 'carmen', password: 'carmen123', name: 'Carmen' }
];

// ==================== DATOS DE USUARIOS DE CAJA ====================
const cashierUsers = [
    { username: 'cajera', password: 'caja123', name: 'Cajera Principal', role: 'Cajera' },
    { username: 'gerente', password: 'gerente123', name: 'Gerente', role: 'Gerente' },
    { username: 'admin', password: 'admin123', name: 'Administrador', role: 'Administrador' }
];

// ==================== DATOS DEL MENÚ ====================
const menu = {
    comidas: [
        { id: 1, name: 'Hamburguesa Bohemia', price: 45, icon: '🍔', category: 'comidas' },
        { id: 2, name: 'Pizza Especial', price: 55, icon: '🍕', category: 'comidas' },
        { id: 3, name: 'Alitas Picantes', price: 40, icon: '🍗', category: 'comidas' },
        { id: 4, name: 'Salchipapas', price: 25, icon: '🍟', category: 'comidas' },
        { id: 5, name: 'Sandwich Club', price: 35, icon: '🥪', category: 'comidas' },
        { id: 6, name: 'Hot Dog Completo', price: 20, icon: '🌭', category: 'comidas' }
    ],
    bebidas: [
        { id: 7, name: 'Coca Cola', price: 10, icon: '🥤', category: 'bebidas' },
        { id: 8, name: 'Sprite', price: 10, icon: '🥤', category: 'bebidas' },
        { id: 9, name: 'Fanta', price: 10, icon: '🥤', category: 'bebidas' },
        { id: 10, name: 'Agua Mineral', price: 8, icon: '💧', category: 'bebidas' },
        { id: 11, name: 'Jugo Natural', price: 15, icon: '🧃', category: 'bebidas' }
    ],
    cervezas: [
        { id: 12, name: 'Cerveza Paceña', price: 18, icon: '🍺', category: 'cervezas' },
        { id: 13, name: 'Cerveza Huari', price: 18, icon: '🍺', category: 'cervezas' },
        { id: 14, name: 'Cerveza Taquiña', price: 18, icon: '🍺', category: 'cervezas' },
        { id: 15, name: 'Cerveza Corona', price: 25, icon: '🍻', category: 'cervezas' },
        { id: 16, name: 'Cerveza Heineken', price: 25, icon: '🍻', category: 'cervezas' }
    ]
};

// ==================== VARIABLES GLOBALES ====================
let currentCart = [];
let orders = [];
let completedOrders = [];
let orderCounter = 1;
let nextItemId = 100;
let currentCategory = 'comidas';
let currentUser = null;
let currentCashierUser = null;
let kitchenTimerInterval = null;

// ==================== FUNCIONES DE LOGIN MESERO ====================
function showLogin() {
    document.getElementById('welcomeScreen').style.display = 'none';
    document.getElementById('loginScreen').style.display = 'flex';
    document.getElementById('username').focus();
}

function backToWelcome() {
    document.getElementById('loginScreen').style.display = 'none';
    document.getElementById('welcomeScreen').style.display = 'block';
    document.getElementById('loginForm').reset();
    document.getElementById('loginError').textContent = '';
}

function handleLogin(event) {
    event.preventDefault();
    
    const username = document.getElementById('username').value.toLowerCase().trim();
    const password = document.getElementById('password').value;
    const errorDiv = document.getElementById('loginError');
    
    const user = users.find(u => u.username === username && u.password === password);
    
    if (user) {
        currentUser = user;
        errorDiv.textContent = '';
        document.getElementById('loginScreen').style.display = 'none';
        document.getElementById('waiterView').style.display = 'flex';
        document.getElementById('header-subtitle').textContent = 'Vista Mesero';
        document.getElementById('currentUser').textContent = `👤 ${user.name}`;
        initializeWaiterView();
        showNotification(`✓ Bienvenida ${user.name}`);
    } else {
        errorDiv.textContent = '❌ Usuario o contraseña incorrectos';
        document.getElementById('password').value = '';
    }
}

function logout() {
    currentUser = null;
    currentCart = [];
    document.getElementById('waiterView').style.display = 'none';
    document.getElementById('welcomeScreen').style.display = 'block';
    document.getElementById('currentUser').textContent = '';
    document.getElementById('loginForm').reset();
    document.getElementById('tableNumber').value = '';
    showNotification('✓ Sesión cerrada');
}

// ==================== FUNCIONES DE LOGIN CAJA ====================
function showCashierLogin() {
    document.getElementById('welcomeScreen').style.display = 'none';
    document.getElementById('cashierLoginScreen').style.display = 'flex';
    document.getElementById('cashierUsername').focus();
}

function backToWelcomeFromCashier() {
    document.getElementById('cashierLoginScreen').style.display = 'none';
    document.getElementById('welcomeScreen').style.display = 'block';
    document.getElementById('cashierLoginForm').reset();
    document.getElementById('cashierLoginError').textContent = '';
}

function handleCashierLogin(event) {
    event.preventDefault();
    
    const username = document.getElementById('cashierUsername').value.toLowerCase().trim();
    const password = document.getElementById('cashierPassword').value;
    const errorDiv = document.getElementById('cashierLoginError');
    
    const user = cashierUsers.find(u => u.username === username && u.password === password);
    
    if (user) {
        currentCashierUser = user;
        errorDiv.textContent = '';
        document.getElementById('cashierLoginScreen').style.display = 'none';
        document.getElementById('cashierView').style.display = 'block';
        document.getElementById('header-subtitle').textContent = `Vista Caja - ${user.role}`;
        document.getElementById('currentUser').textContent = `💰 ${user.name} (${user.role})`;
        renderCashier();
        showNotification(`✓ Acceso autorizado: ${user.name}`);
    } else {
        errorDiv.textContent = '❌ Usuario o contraseña incorrectos';
        document.getElementById('cashierPassword').value = '';
    }
}

function logoutCashier() {
    currentCashierUser = null;
    document.getElementById('cashierView').style.display = 'none';
    document.getElementById('welcomeScreen').style.display = 'block';
    document.getElementById('currentUser').textContent = '';
    document.getElementById('cashierLoginForm').reset();
    document.getElementById('header-subtitle').textContent = 'Sistema de Gestión de Pedidos';
    showNotification('✓ Sesión de caja cerrada');
}

// ==================== INICIALIZAR VISTA MESERO ====================
function initializeWaiterView() {
    // Generar opciones de mesas (1-25)
    const tableSelect = document.getElementById('tableNumber');
    tableSelect.innerHTML = '<option value="">Seleccionar mesa</option>';
    for (let i = 1; i <= 25; i++) {
        const option = document.createElement('option');
        option.value = i;
        option.textContent = `Mesa ${i}`;
        tableSelect.appendChild(option);
    }
    
    showCategory('comidas');
    renderCart();
}

// ==================== FUNCIONES DE NAVEGACIÓN ====================
function selectRole(role) {
    document.getElementById('welcomeScreen').style.display = 'none';
    
    if (role === 'kitchen') {
        document.getElementById('kitchenView').style.display = 'block';
        document.getElementById('header-subtitle').textContent = 'Vista Cocina';
        renderOrders();
    }
}

function goBack() {
    document.getElementById('kitchenView').style.display = 'none';
    document.getElementById('welcomeScreen').style.display = 'block';
    document.getElementById('header-subtitle').textContent = 'Sistema de Gestión de Pedidos';
}

// ==================== FUNCIONES DEL MESERO ====================
function showCategory(category) {
    currentCategory = category;
    const tabs = document.querySelectorAll('.tab-btn');
    tabs.forEach(tab => tab.classList.remove('active'));
    event.target.classList.add('active');
    
    const container = document.getElementById('menuContainer');
    container.innerHTML = '';
    
    menu[category].forEach(item => {
        const itemDiv = document.createElement('div');
        itemDiv.className = 'menu-item';
        itemDiv.innerHTML = `
            <div class="menu-item-icon">${item.icon}</div>
            <h3>${item.name}</h3>
            <p>Bs. ${item.price.toFixed(2)}</p>
            <button class="add-btn" onclick="addToCart(${item.id})">+ Agregar</button>
        `;
        container.appendChild(itemDiv);
    });
}

function addToCart(itemId) {
    const allItems = [...menu.comidas, ...menu.bebidas, ...menu.cervezas];
    const item = allItems.find(i => i.id === itemId);
    
    const existingItem = currentCart.find(i => i.id === itemId);
    if (existingItem) {
        existingItem.quantity++;
    } else {
        currentCart.push({ ...item, quantity: 1 });
    }
    
    renderCart();
    showNotification('✓ Agregado al pedido');
}

function removeFromCart(itemId) {
    currentCart = currentCart.filter(item => item.id !== itemId);
    renderCart();
    showNotification('✓ Producto eliminado');
}

function renderCart() {
    const container   = document.getElementById('cartItems');
    const totalElement = document.getElementById('cartTotal');
    const sendBtn     = document.getElementById('sendOrderBtn');
    const cartCountEl = document.getElementById('cartCount');

    const totalItems = currentCart.reduce((sum, i) => sum + i.quantity, 0);
    if (cartCountEl) cartCountEl.textContent = totalItems;

    if (currentCart.length === 0) {
        container.innerHTML = '<div class="empty-state"><div class="empty-state-icon">🛒</div><p>No hay productos en el pedido</p></div>';
        totalElement.textContent = 'Bs. 0.00';
        sendBtn.disabled = true;
        return;
    }

    container.innerHTML = '';
    let total = 0;

    currentCart.forEach(item => {
        const subtotal = item.price * item.quantity;
        total += subtotal;

        const itemDiv = document.createElement('div');
        itemDiv.className = 'cart-item';
        itemDiv.innerHTML = `
            <div class="cart-item-info">
                <div class="cart-item-name">${item.icon} ${item.name}</div>
                <div style="color:var(--text-secondary);font-size:0.83rem;margin-top:0.2rem;">
                    Bs. ${item.price.toFixed(2)} c/u &nbsp;=&nbsp;
                    <span style="color:var(--orange);font-weight:700;">Bs. ${subtotal.toFixed(2)}</span>
                </div>
            </div>
            <div class="cart-qty-controls">
                <button class="qty-btn minus" onclick="changeQty(${item.id}, -1)" title="Reducir">−</button>
                <span class="qty-display">${item.quantity}</span>
                <button class="qty-btn" onclick="changeQty(${item.id}, 1)" title="Aumentar">+</button>
            </div>
        `;
        container.appendChild(itemDiv);
    });

    totalElement.textContent = `Bs. ${total.toFixed(2)}`;
    totalElement.classList.remove('updated');
    void totalElement.offsetWidth;
    totalElement.classList.add('updated');
    setTimeout(() => totalElement.classList.remove('updated'), 420);

    sendBtn.disabled = false;
}

function sendOrder() {
    if (currentCart.length === 0) return;
    
    const tableNumber = document.getElementById('tableNumber').value;
    
    if (!tableNumber) {
        showNotification('❌ Por favor selecciona una mesa');
        return;
    }
    
    const now = new Date();
    const order = {
        id: orderCounter++,
        items: [...currentCart],
        total: currentCart.reduce((sum, item) => sum + (item.price * item.quantity), 0),
        time: now.toLocaleTimeString('es-BO', { hour: '2-digit', minute: '2-digit' }),
        date: now.toLocaleDateString('es-BO'),
        fullDate: now,
        status: 'pending',
        table: tableNumber,
        waiter: currentUser.name
    };
    
    orders.push(order);
    currentCart = [];
    renderCart();
    document.getElementById('tableNumber').value = '';
    showNotification('✓ Pedido enviado a cocina exitosamente');
    // Guardar automáticamente después de enviar pedido
    if (typeof guardarTodo === 'function') {
        guardarTodo();
    }
}

// ==================== FUNCIONES DE LA COCINA ====================
function getOrderMinutes(order) {
    return Math.floor((Date.now() - new Date(order.fullDate).getTime()) / 60000);
}

function getTimerClass(minutes) {
    if (minutes >= 15) return 'timer-urgent';
    if (minutes >= 8)  return 'timer-warning';
    return 'timer-ok';
}

function getUrgencyClass(minutes) {
    if (minutes >= 15) return 'urgent';
    if (minutes >= 8)  return 'warning';
    return 'ok';
}

function startKitchenTimers() {
    if (kitchenTimerInterval) clearInterval(kitchenTimerInterval);
    kitchenTimerInterval = setInterval(() => {
        document.querySelectorAll('[data-order-id]').forEach(card => {
            const orderId = parseInt(card.dataset.orderId);
            const order = orders.find(o => o.id === orderId);
            if (!order) return;
            const min = getOrderMinutes(order);
            const timerEl = card.querySelector('.order-timer');
            if (timerEl) {
                timerEl.className = `order-timer ${getTimerClass(min)}`;
                timerEl.textContent = `⏱ ${min}m`;
            }
            card.className = `order-card ${getUrgencyClass(min)}`;
            card.dataset.orderId = orderId;
        });
    }, 15000);
}

function renderOrders() {
    const container = document.getElementById('ordersContainer');
    const pendingOrders = orders.filter(o => o.status === 'pending');
    const badge = document.getElementById('ordersBadge');
    if (badge) badge.textContent = pendingOrders.length;

    if (pendingOrders.length === 0) {
        container.innerHTML = '<div class="empty-state"><div class="empty-state-icon">✓</div><p>No hay pedidos pendientes</p><p style="color:var(--text-secondary);font-size:0.9rem;margin-top:0.5rem;">Todos los pedidos han sido completados</p></div>';
        if (kitchenTimerInterval) { clearInterval(kitchenTimerInterval); kitchenTimerInterval = null; }
        return;
    }

    container.innerHTML = '';
    pendingOrders.forEach(order => {
        const min = getOrderMinutes(order);
        const timerClass   = getTimerClass(min);
        const urgencyClass = getUrgencyClass(min);

        const orderDiv = document.createElement('div');
        orderDiv.className = `order-card ${urgencyClass}`;
        orderDiv.dataset.orderId = order.id;

        let itemsHTML = '';
        order.items.forEach(item => {
            itemsHTML += `<div class="order-item-line">${item.icon} ${item.name} <span style="color:var(--orange);font-weight:700;">x${item.quantity}</span></div>`;
        });

        orderDiv.innerHTML = `
            <div class="order-header">
                <span class="order-number">Pedido #${order.id}</span>
                <span class="order-timer ${timerClass}">⏱ ${min}m</span>
            </div>
            <div class="order-info">
                <div class="order-info-line">
                    <span class="order-info-label">📍 Mesa:</span>
                    <span style="font-weight:700;">Mesa ${order.table}</span>
                </div>
                <div class="order-info-line">
                    <span class="order-info-label">👤 Mesero/a:</span>
                    <span>${order.waiter}</span>
                </div>
                <div class="order-info-line">
                    <span class="order-info-label">🕐 Hora:</span>
                    <span>${order.time}</span>
                </div>
            </div>
            <div class="order-items-list">${itemsHTML}</div>
            <div style="display:flex;justify-content:space-between;align-items:center;margin:1rem 0 1.2rem;font-weight:800;">
                <span style="color:var(--text-secondary);font-size:0.9rem;">Total del Pedido</span>
                <span style="color:var(--orange-light);font-size:1.4rem;">Bs. ${order.total.toFixed(2)}</span>
            </div>
            <button class="complete-btn" onclick="completeOrder(${order.id})">
                ✓ Marcar como Completado
            </button>
        `;
        container.appendChild(orderDiv);
    });

    startKitchenTimers();
}

function completeOrder(orderId) {
    const order = orders.find(o => o.id === orderId);
    if (order) {
        order.status = 'completed';
        order.completedTime = new Date().toLocaleTimeString('es-BO', { hour: '2-digit', minute: '2-digit' });
        completedOrders.push(order);
        renderOrders();
        showNotification('✓ Pedido #' + orderId + ' completado');
    }
}

// ==================== FUNCIONES DE CAJA ====================
function animateCounter(el, target, prefix = '', suffix = '', duration = 900) {
    const start = performance.now();
    const startVal = 0;
    function tick(now) {
        const elapsed  = now - start;
        const progress = Math.min(elapsed / duration, 1);
        const eased    = 1 - Math.pow(1 - progress, 3);
        const current  = Math.round(startVal + (target - startVal) * eased);
        el.textContent = prefix + current.toLocaleString('es-BO') + suffix;
        if (progress < 1) requestAnimationFrame(tick);
        else el.textContent = prefix + target.toLocaleString('es-BO') + suffix;
    }
    requestAnimationFrame(tick);
}

function animateCurrency(el, target, duration = 900) {
    const start = performance.now();
    function tick(now) {
        const elapsed  = now - start;
        const progress = Math.min(elapsed / duration, 1);
        const eased    = 1 - Math.pow(1 - progress, 3);
        el.textContent = `Bs. ${(target * eased).toFixed(2)}`;
        if (progress < 1) requestAnimationFrame(tick);
        else el.textContent = `Bs. ${target.toFixed(2)}`;
    }
    requestAnimationFrame(tick);
}

function renderCashier() {
    const totalOrdersEl = document.getElementById('totalOrders');
    const totalSalesEl  = document.getElementById('totalSales');
    const totalFoodsEl  = document.getElementById('totalFoods');
    const totalDrinksEl = document.getElementById('totalDrinks');
    const listEl        = document.getElementById('completedOrdersList');

    const completedCount = completedOrders.length;
    const totalSales     = completedOrders.reduce((sum, o) => sum + o.total, 0);

    let foodCount = 0, drinkCount = 0;
    completedOrders.forEach(order => {
        order.items.forEach(item => {
            if (item.category === 'comidas') foodCount  += item.quantity;
            else                             drinkCount += item.quantity;
        });
    });

    animateCounter(totalOrdersEl, completedCount);
    animateCounter(totalFoodsEl,  foodCount);
    animateCounter(totalDrinksEl, drinkCount);
    animateCurrency(totalSalesEl, totalSales);

    if (completedOrders.length === 0) {
        listEl.innerHTML = '<div class="empty-state"><div class="empty-state-icon">📋</div><p>No hay pedidos completados</p><p style="color:var(--text-secondary);font-size:0.9rem;margin-top:0.5rem;">Los pedidos completados aparecerán aquí</p></div>';
        return;
    }

    listEl.innerHTML = '';
    completedOrders.slice().reverse().forEach((order, idx) => {
        const orderDiv = document.createElement('div');
        orderDiv.className = 'completed-order';
        orderDiv.style.animationDelay = `${idx * 0.04}s`;

        let itemsHTML = '';
        order.items.forEach(item => {
            itemsHTML += `<div style="color:var(--text-secondary);padding:0.3rem 0;font-size:0.88rem;">${item.icon} ${item.name} x${item.quantity} &nbsp;— <span style="color:var(--orange);">Bs. ${(item.price * item.quantity).toFixed(2)}</span></div>`;
        });

        orderDiv.innerHTML = `
            <div style="display:flex;justify-content:space-between;margin-bottom:0.5rem;flex-wrap:wrap;gap:0.5rem;">
                <span style="background:linear-gradient(135deg,var(--orange),var(--orange-light));-webkit-background-clip:text;-webkit-text-fill-color:transparent;font-weight:800;font-size:1.05rem;">Pedido #${order.id}</span>
                <span style="color:var(--text-secondary);font-size:0.85rem;">🕐 ${order.time} → ✓ ${order.completedTime}</span>
            </div>
            <div style="color:var(--text-secondary);margin-bottom:0.65rem;font-size:0.88rem;">
                📍 Mesa ${order.table} &nbsp;|&nbsp; 👤 ${order.waiter}
            </div>
            ${itemsHTML}
            <div style="display:flex;justify-content:space-between;align-items:center;margin-top:0.65rem;padding-top:0.65rem;border-top:1px solid rgba(255,255,255,0.08);font-weight:800;">
                <span style="color:var(--text-secondary);font-size:0.85rem;">Total del Pedido</span>
                <span style="background:linear-gradient(135deg,var(--green),var(--green-light));-webkit-background-clip:text;-webkit-text-fill-color:transparent;font-size:1.15rem;">Bs. ${order.total.toFixed(2)}</span>
            </div>
        `;
        listEl.appendChild(orderDiv);
    });
}

// ==================== FUNCIONES DE REPORTES ====================

// Filtrar pedidos por fecha
function filterOrdersByDate(type) {
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    
    return completedOrders.filter(order => {
        const orderDate = new Date(order.fullDate);
        const orderDay = new Date(orderDate.getFullYear(), orderDate.getMonth(), orderDate.getDate());
        
        if (type === 'daily') {
            return orderDay.getTime() === today.getTime();
        } else if (type === 'weekly') {
            const weekAgo = new Date(today);
            weekAgo.setDate(weekAgo.getDate() - 7);
            return orderDay >= weekAgo;
        } else if (type === 'monthly') {
            return orderDate.getMonth() === now.getMonth() && 
                   orderDate.getFullYear() === now.getFullYear();
        }
        return false;
    });
}

// Generar datos del reporte
function generateReportData(orders, type) {
    const total = orders.reduce((sum, order) => sum + order.total, 0);
    
    let foodCount = 0;
    let drinkCount = 0;
    let productSummary = {};
    
    orders.forEach(order => {
        order.items.forEach(item => {
            if (item.category === 'comidas') {
                foodCount += item.quantity;
            } else {
                drinkCount += item.quantity;
            }
            
            if (!productSummary[item.name]) {
                productSummary[item.name] = {
                    quantity: 0,
                    total: 0,
                    category: item.category
                };
            }
            productSummary[item.name].quantity += item.quantity;
            productSummary[item.name].total += item.price * item.quantity;
        });
    });
    
    return {
        orders,
        total,
        foodCount,
        drinkCount,
        productSummary,
        type
    };
}

// Descargar reportes
function downloadDailyReport(format) {
    const orders = filterOrdersByDate('daily');
    if (orders.length === 0) {
        showNotification('❌ No hay ventas del día actual');
        return;
    }
    const data = generateReportData(orders, 'Diario');
    if (format === 'excel') {
        downloadExcel(data);
    } else {
        downloadPDF(data);
    }
}

function downloadWeeklyReport(format) {
    const orders = filterOrdersByDate('weekly');
    if (orders.length === 0) {
        showNotification('❌ No hay ventas de los últimos 7 días');
        return;
    }
    const data = generateReportData(orders, 'Semanal');
    if (format === 'excel') {
        downloadExcel(data);
    } else {
        downloadPDF(data);
    }
}

function downloadMonthlyReport(format) {
    const orders = filterOrdersByDate('monthly');
    if (orders.length === 0) {
        showNotification('❌ No hay ventas del mes actual');
        return;
    }
    const data = generateReportData(orders, 'Mensual');
    if (format === 'excel') {
        downloadExcel(data);
    } else {
        downloadPDF(data);
    }
}

// Generar Excel (CSV)
function downloadExcel(data) {
    let csv = 'REPORTE ' + data.type.toUpperCase() + ' - BOHEMIA FOOD DRINKS\n';
    csv += 'Fecha de Generacion: ' + new Date().toLocaleString('es-BO') + '\n';
    csv += 'Generado por: ' + (currentCashierUser ? currentCashierUser.name + ' (' + currentCashierUser.role + ')' : 'Sistema') + '\n\n';
    
    csv += '=== RESUMEN ===\n';
    csv += 'Total Pedidos,' + data.orders.length + '\n';
    csv += 'Total Vendido,Bs. ' + data.total.toFixed(2) + '\n';
    csv += 'Comidas Vendidas,' + data.foodCount + '\n';
    csv += 'Bebidas Vendidas,' + data.drinkCount + '\n\n';
    
    csv += '=== DETALLE DE PRODUCTOS ===\n';
    csv += 'Producto,Cantidad,Total,Categoria\n';
    const sortedProducts = Object.entries(data.productSummary).sort((a, b) => b[1].quantity - a[1].quantity);
    sortedProducts.forEach(([product, item]) => {
        csv += `${product},${item.quantity},Bs. ${item.total.toFixed(2)},${item.category}\n`;
    });
    
    csv += '\n=== DETALLE DE PEDIDOS ===\n';
    csv += 'Numero,Fecha,Hora,Mesa,Mesero/a,Total\n';
    data.orders.forEach(order => {
        csv += `#${order.id},${order.date},${order.time},${order.table},${order.waiter},Bs. ${order.total.toFixed(2)}\n`;
    });
    
    const blob = new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    const fecha = new Date().toLocaleDateString('es-BO').replace(/\//g, '-');
    link.setAttribute('href', url);
    link.setAttribute('download', `Reporte_${data.type}_BOHEMIA_${fecha}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    showNotification('✓ Reporte Excel descargado exitosamente');
}

// Generar PDF
function downloadPDF(data) {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    
    let y = 20;
    
    // Título
    doc.setFontSize(18);
    doc.setTextColor(255, 215, 0);
    doc.text('BOHEMIA FOOD DRINKS', 105, y, { align: 'center' });
    
    y += 10;
    doc.setFontSize(14);
    doc.setTextColor(0, 0, 0);
    doc.text(`REPORTE ${data.type.toUpperCase()}`, 105, y, { align: 'center' });
    
    y += 8;
    doc.setFontSize(10);
    doc.text(`Fecha: ${new Date().toLocaleDateString('es-BO')} - Hora: ${new Date().toLocaleTimeString('es-BO')}`, 105, y, { align: 'center' });
    
    y += 6;
    if (currentCashierUser) {
        doc.text(`Generado por: ${currentCashierUser.name} (${currentCashierUser.role})`, 105, y, { align: 'center' });
        y += 6;
    }
    
    // Resumen
    y += 10;
    doc.setFontSize(12);
    doc.setTextColor(255, 215, 0);
    doc.text('RESUMEN', 20, y);
    
    y += 8;
    doc.setFontSize(10);
    doc.setTextColor(0, 0, 0);
    doc.text(`Total Pedidos: ${data.orders.length}`, 20, y);
    y += 6;
    doc.text(`Total Vendido: Bs. ${data.total.toFixed(2)}`, 20, y);
    y += 6;
    doc.text(`Comidas Vendidas: ${data.foodCount}`, 20, y);
    y += 6;
    doc.text(`Bebidas Vendidas: ${data.drinkCount}`, 20, y);
    
    // Productos más vendidos
    y += 12;
    doc.setFontSize(12);
    doc.setTextColor(255, 215, 0);
    doc.text('PRODUCTOS MAS VENDIDOS', 20, y);
    
    y += 8;
    doc.setFontSize(9);
    doc.setTextColor(0, 0, 0);
    
    const products = Object.entries(data.productSummary)
        .sort((a, b) => b[1].quantity - a[1].quantity)
        .slice(0, 10);
    
    products.forEach(([name, item]) => {
        if (y > 270) {
            doc.addPage();
            y = 20;
        }
        doc.text(`${name}: ${item.quantity} und - Bs. ${item.total.toFixed(2)}`, 20, y);
        y += 5;
    });
    
    // Detalle de pedidos
    y += 10;
    if (y > 250) {
        doc.addPage();
        y = 20;
    }
    doc.setFontSize(12);
    doc.setTextColor(255, 215, 0);
    doc.text('DETALLE DE PEDIDOS', 20, y);
    
    y += 8;
    doc.setFontSize(8);
    doc.setTextColor(0, 0, 0);
    
    data.orders.forEach(order => {
        if (y > 270) {
            doc.addPage();
            y = 20;
        }
        doc.text(`Pedido #${order.id} - Mesa ${order.table} - ${order.waiter} - Bs. ${order.total.toFixed(2)}`, 20, y);
        y += 5;
    });
    
    const fecha = new Date().toLocaleDateString('es-BO').replace(/\//g, '-');
    doc.save(`Reporte_${data.type}_BOHEMIA_${fecha}.pdf`);
    
    showNotification('✓ Reporte PDF descargado exitosamente');
}

// ==================== NOTIFICACIONES ====================
function showNotification(message, type = 'success') {
    document.querySelectorAll('.notification').forEach(n => n.remove());

    const notification = document.createElement('div');
    const isError   = message.includes('❌') || type === 'error';
    const isWarning = message.includes('⚠️') || type === 'warning';

    notification.className = 'notification' +
        (isError   ? ' notif-error'   : '') +
        (isWarning ? ' notif-warning' : '');
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'notifSlideOut 0.4s cubic-bezier(0.4,0,0.6,1) forwards';
        setTimeout(() => notification.remove(), 420);
    }, 2500);
}

// ==================== ACTUALIZACIÓN AUTOMÁTICA ====================
setInterval(() => {
    if (document.getElementById('kitchenView').style.display === 'block') {
        renderOrders();
    }
    if (document.getElementById('cashierView').style.display === 'block') {
        renderCashier();
    }
}, 2000);

// ==================== INICIALIZACIÓN ====================
console.log('🍺 Sistema BOHEMIA FOOD DRINKS iniciado correctamente');
console.log('👤 5 meseras configuradas');
console.log('💰 3 usuarios de caja configurados');
console.log('🍽️ 16 productos en el menú');
console.log('📍 25 mesas disponibles');
// ==================== SISTEMA DE AUTOGUARDADO ====================
function guardarTodo() {
    try {
        const estado = {
            menu: menu,
            orders: orders,
            completedOrders: completedOrders,
            orderCounter: orderCounter,
            nextItemId: nextItemId,
            timestamp: new Date().toISOString()
        };
        localStorage.setItem('bohemiaEstado', JSON.stringify(estado));
        console.log('✓ Sistema guardado:', new Date().toLocaleTimeString());
    } catch(e) {
        console.error('Error al guardar:', e);
    }
}

function cargarTodo() {
    try {
        const guardado = localStorage.getItem('bohemiaEstado');
        if (guardado) {
            const estado = JSON.parse(guardado);
            if (estado.menu) menu = estado.menu;
            if (estado.orders) orders = estado.orders;
            if (estado.completedOrders) completedOrders = estado.completedOrders;
            if (estado.orderCounter) orderCounter = estado.orderCounter;
            if (estado.nextItemId) nextItemId = estado.nextItemId;
            console.log('✓ Datos restaurados');
        }
    } catch(e) {
        console.error('Error al cargar:', e);
    }
}

// Cargar datos al inicio
cargarTodo();

// Autoguardado cada 5 minutos (300000 ms)
setInterval(guardarTodo, 300000);

// Backup cada 1 hora (3600000 ms)
setInterval(function() {
    try {
        const backup = {
            menu: menu,
            orders: orders,
            completedOrders: completedOrders,
            orderCounter: orderCounter,
            timestamp: new Date().toISOString()
        };
        const backupKey = 'bohemiaBackup_' + Date.now();
        localStorage.setItem(backupKey, JSON.stringify(backup));
        
        // Mantener solo últimos 5 backups
        const keys = Object.keys(localStorage).filter(k => k.startsWith('bohemiaBackup_')).sort().reverse();
        if (keys.length > 5) {
            for (let i = 5; i < keys.length; i++) {
                localStorage.removeItem(keys[i]);
            }
        }
        console.log('✓ Backup creado:', new Date().toLocaleTimeString('es-BO'));
        showNotification('✓ Backup automático creado');
    } catch(e) {
        console.error('Error backup:', e);
    }
}, 3600000);

console.log('💾 Autoguardado activado: Cada 5 minutos');
console.log('📦 Backup automático: Cada 1 hora');

// ==================== FUNCIONES DE ADMIN ====================
let currentAdminUser = null;
let editingItemId = null;
let currentMenuFilter = 'all';

function showAdminLogin() {
    document.getElementById('welcomeScreen').style.display = 'none';
    document.getElementById('adminLoginScreen').style.display = 'flex';
}

function backToWelcomeFromAdmin() {
    document.getElementById('adminLoginScreen').style.display = 'none';
    document.getElementById('welcomeScreen').style.display = 'block';
    document.getElementById('adminLoginForm').reset();
    document.getElementById('adminLoginError').textContent = '';
}

function handleAdminLogin(event) {
    event.preventDefault();
    const username = document.getElementById('adminUsername').value.toLowerCase().trim();
    const password = document.getElementById('adminPassword').value;
    
    // Usuario admin: admin/admin123
    if (username === 'admin' && password === 'admin123') {
        currentAdminUser = { username: 'admin', name: 'Administrador' };
        document.getElementById('adminLoginScreen').style.display = 'none';
        document.getElementById('adminView').style.display = 'block';
        document.getElementById('header-subtitle').textContent = 'Panel Administrativo';
        document.getElementById('currentUser').textContent = '⚙️ Administrador';
        renderAdminMenu();
        showNotification('✓ Acceso concedido');
    } else {
        document.getElementById('adminLoginError').textContent = '❌ Credenciales incorrectas';
    }
}

function logoutAdmin() {
    currentAdminUser = null;
    document.getElementById('adminView').style.display = 'none';
    document.getElementById('welcomeScreen').style.display = 'block';
    document.getElementById('currentUser').textContent = '';
    document.getElementById('header-subtitle').textContent = 'Sistema Premium';
    showNotification('✓ Sesión cerrada');
}

function filterMenuAdmin(category) {
    currentMenuFilter = category;
    
    // Actualizar botones activos
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');
    
    renderAdminMenu();
}

function renderAdminMenu() {
    const container = document.getElementById('adminMenuList');
    let items = [...menu.comidas, ...menu.bebidas, ...menu.cervezas];
    
    if (currentMenuFilter !== 'all') {
        items = items.filter(i => i.category === currentMenuFilter);
    }
    
    if (items.length === 0) {
        container.innerHTML = '<div class="empty-state"><div class="empty-state-icon">📭</div><p>No hay productos</p></div>';
        return;
    }
    
    container.innerHTML = '';
    
    items.forEach(item => {
        const itemDiv = document.createElement('div');
        itemDiv.className = 'admin-menu-item';
        itemDiv.innerHTML = `
            <div class="item-header">
                <div class="item-icon-display">${item.icon}</div>
                <div class="item-actions">
                    <button class="btn-icon btn-edit" onclick="editMenuItem(${item.id})">✏️</button>
                    <button class="btn-icon btn-delete" onclick="deleteMenuItem(${item.id})">🗑️</button>
                </div>
            </div>
            <div class="item-info">
                <h4>${item.name}</h4>
                <div class="item-price">Bs. ${item.price.toFixed(2)}</div>
                <span class="item-category">${getCategoryLabel(item.category)}</span>
            </div>
        `;
        container.appendChild(itemDiv);
    });
}

function getCategoryLabel(category) {
    const labels = {
        'comidas': '🍔 Comidas',
        'bebidas': '🥤 Bebidas',
        'cervezas': '🍺 Cervezas'
    };
    return labels[category] || category;
}

function showAddItemModal() {
    editingItemId = null;
    document.getElementById('modalTitle').textContent = 'Agregar Producto';
    document.getElementById('btnSaveText').textContent = 'Guardar Producto';
    document.getElementById('itemForm').reset();
    document.getElementById('itemModal').classList.add('active');
}

function editMenuItem(itemId) {
    const allItems = [...menu.comidas, ...menu.bebidas, ...menu.cervezas];
    const item = allItems.find(i => i.id === itemId);
    
    if (!item) return;
    
    editingItemId = itemId;
    document.getElementById('modalTitle').textContent = 'Editar Producto';
    document.getElementById('btnSaveText').textContent = 'Actualizar Producto';
    document.getElementById('itemIcon').value = item.icon;
    document.getElementById('itemName').value = item.name;
    document.getElementById('itemPrice').value = item.price;
    document.getElementById('itemCategory').value = item.category;
    document.getElementById('itemModal').classList.add('active');
}

function closeItemModal() {
    document.getElementById('itemModal').classList.remove('active');
    editingItemId = null;
}

function saveMenuItem(event) {
    event.preventDefault();
    
    const icon = document.getElementById('itemIcon').value.trim();
    const name = document.getElementById('itemName').value.trim();
    const price = parseFloat(document.getElementById('itemPrice').value);
    const category = document.getElementById('itemCategory').value;
    
    if (!icon || !name || !price || !category) {
        showNotification('⚠️ Por favor completa todos los campos');
        return;
    }
    
    if (editingItemId) {
        // Editar producto existente
        const allItems = [...menu.comidas, ...menu.bebidas, ...menu.cervezas];
        const item = allItems.find(i => i.id === editingItemId);
        
        if (item) {
            // Remover de categoría anterior
            menu[item.category] = menu[item.category].filter(i => i.id !== editingItemId);
            
            // Actualizar producto
            item.icon = icon;
            item.name = name;
            item.price = price;
            item.category = category;
            
            // Agregar a nueva categoría
            menu[category].push(item);
            
            showNotification('✓ Producto actualizado');
        }
    } else {
        // Agregar nuevo producto
        const newItem = {
            id: nextItemId++,
            icon: icon,
            name: name,
            price: price,
            category: category
        };
        
        menu[category].push(newItem);
        showNotification('✓ Producto agregado');
    }
    
    // Guardar cambios
    if (typeof guardarTodo === 'function') {
        guardarTodo();
    }
    
    renderAdminMenu();
    closeItemModal();
}

function deleteMenuItem(itemId) {
    if (!confirm('¿Estás seguro de que deseas eliminar este producto?')) {
        return;
    }
    
    const allItems = [...menu.comidas, ...menu.bebidas, ...menu.cervezas];
    const item = allItems.find(i => i.id === itemId);
    
    if (item) {
        menu[item.category] = menu[item.category].filter(i => i.id !== itemId);
        
        // Guardar cambios
        if (typeof guardarTodo === 'function') {
            guardarTodo();
        }
        
        renderAdminMenu();
        showNotification('✓ Producto eliminado');
    }
}

// ==================== SISTEMA DE REPORTES ====================
function generateReport(period) {
    console.log('Generando reporte:', period);
    
    try {
        // Calcular fechas según el período
        const now = new Date();
        let startDate, endDate, periodName;
        
        switch(period) {
            case 'daily':
                startDate = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 0, 0, 0);
                endDate = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 23, 59, 59);
                periodName = 'Diario - ' + now.toLocaleDateString('es-BO');
                break;
                
            case 'weekly':
                startDate = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
                endDate = now;
                periodName = 'Semanal - Últimos 7 días';
                break;
                
            case 'monthly':
                startDate = new Date(now.getFullYear(), now.getMonth(), 1);
                endDate = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59);
                periodName = 'Mensual - ' + now.toLocaleString('es-BO', { month: 'long', year: 'numeric' });
                break;
                
            case 'yearly':
                startDate = new Date(now.getFullYear(), 0, 1);
                endDate = new Date(now.getFullYear(), 11, 31, 23, 59, 59);
                periodName = 'Anual - ' + now.getFullYear();
                break;
        }
        
        // Filtrar pedidos completados por el período
        const filteredOrders = completedOrders.filter(order => {
            const orderDate = new Date(order.fullDate);
            return orderDate >= startDate && orderDate <= endDate;
        });
        
        if (filteredOrders.length === 0) {
            showNotification('⚠️ No hay datos para este período');
            return;
        }
        
        // Calcular estadísticas
        const stats = calculateStats(filteredOrders);
        
        // Generar PDF
        generatePDF(periodName, filteredOrders, stats);
        
    } catch(error) {
        console.error('Error al generar reporte:', error);
        showNotification('❌ Error al generar reporte');
    }
}

function calculateStats(orders) {
    const stats = {
        totalOrders: orders.length,
        totalSales: 0,
        totalProducts: 0,
        productsCount: {},
        categoriesCount: { comidas: 0, bebidas: 0, cervezas: 0 },
        averageTicket: 0,
        topProducts: []
    };
    
    // Calcular totales y contadores
    orders.forEach(order => {
        stats.totalSales += order.total;
        
        order.items.forEach(item => {
            stats.totalProducts += item.quantity;
            
            // Contar productos
            if (!stats.productsCount[item.name]) {
                stats.productsCount[item.name] = {
                    name: item.name,
                    icon: item.icon,
                    quantity: 0,
                    total: 0,
                    category: item.category
                };
            }
            stats.productsCount[item.name].quantity += item.quantity;
            stats.productsCount[item.name].total += item.price * item.quantity;
            
            // Contar por categoría
            if (stats.categoriesCount[item.category] !== undefined) {
                stats.categoriesCount[item.category] += item.quantity;
            }
        });
    });
    
    // Calcular promedio de ticket
    stats.averageTicket = stats.totalSales / stats.totalOrders;
    
    // Top 5 productos más vendidos
    stats.topProducts = Object.values(stats.productsCount)
        .sort((a, b) => b.quantity - a.quantity)
        .slice(0, 5);
    
    return stats;
}

function generatePDF(periodName, orders, stats) {
    try {
        const { jsPDF } = window.jspdf;
        const doc = new jsPDF();
        
        // Configuración
        const pageWidth = doc.internal.pageSize.getWidth();
        const margin = 20;
        let yPos = 20;
        
        // ENCABEZADO
        doc.setFontSize(22);
        doc.setTextColor(168, 85, 247);
        doc.text('BOHEMIA FOOD & DRINKS', pageWidth / 2, yPos, { align: 'center' });
        
        yPos += 10;
        doc.setFontSize(16);
        doc.setTextColor(0, 0, 0);
        doc.text('Informe de Ventas - ' + periodName, pageWidth / 2, yPos, { align: 'center' });
        
        yPos += 5;
        doc.setFontSize(10);
        doc.setTextColor(100, 100, 100);
        doc.text('Generado: ' + new Date().toLocaleString('es-BO'), pageWidth / 2, yPos, { align: 'center' });
        
        yPos += 15;
        doc.setDrawColor(168, 85, 247);
        doc.line(margin, yPos, pageWidth - margin, yPos);
        
        // RESUMEN EJECUTIVO
        yPos += 10;
        doc.setFontSize(14);
        doc.setTextColor(249, 115, 22);
        doc.text('📊 RESUMEN EJECUTIVO', margin, yPos);
        
        yPos += 10;
        doc.setFontSize(11);
        doc.setTextColor(0, 0, 0);
        
        const summaryData = [
            ['Total de Pedidos:', stats.totalOrders.toString()],
            ['Total de Ventas:', 'Bs. ' + stats.totalSales.toFixed(2)],
            ['Productos Vendidos:', stats.totalProducts.toString()],
            ['Promedio por Ticket:', 'Bs. ' + stats.averageTicket.toFixed(2)]
        ];
        
        summaryData.forEach(([label, value]) => {
            doc.text(label, margin + 5, yPos);
            doc.setFont(undefined, 'bold');
            doc.text(value, margin + 80, yPos);
            doc.setFont(undefined, 'normal');
            yPos += 7;
        });
        
        // VENTAS POR CATEGORÍA
        yPos += 10;
        doc.setFontSize(14);
        doc.setTextColor(59, 130, 246);
        doc.text('📈 VENTAS POR CATEGORÍA', margin, yPos);
        
        yPos += 10;
        doc.setFontSize(11);
        doc.setTextColor(0, 0, 0);
        
        doc.text('🍔 Comidas: ' + stats.categoriesCount.comidas + ' unidades', margin + 5, yPos);
        yPos += 7;
        doc.text('🥤 Bebidas: ' + stats.categoriesCount.bebidas + ' unidades', margin + 5, yPos);
        yPos += 7;
        doc.text('🍺 Cervezas: ' + stats.categoriesCount.cervezas + ' unidades', margin + 5, yPos);
        
        // TOP 5 PRODUCTOS MÁS VENDIDOS
        yPos += 15;
        doc.setFontSize(14);
        doc.setTextColor(16, 185, 129);
        doc.text('🏆 TOP 5 PRODUCTOS MÁS VENDIDOS', margin, yPos);
        
        yPos += 10;
        doc.setFontSize(10);
        doc.setTextColor(0, 0, 0);
        
        stats.topProducts.forEach((product, index) => {
            const rank = (index + 1) + '.';
            const productInfo = product.icon + ' ' + product.name;
            const quantity = product.quantity + ' uds.';
            const total = 'Bs. ' + product.total.toFixed(2);
            
            doc.text(rank, margin + 5, yPos);
            doc.text(productInfo, margin + 15, yPos);
            doc.text(quantity, margin + 100, yPos);
            doc.setFont(undefined, 'bold');
            doc.text(total, margin + 140, yPos);
            doc.setFont(undefined, 'normal');
            yPos += 7;
        });
        
        // NUEVA PÁGINA PARA DETALLES
        doc.addPage();
        yPos = 20;
        
        doc.setFontSize(14);
        doc.setTextColor(168, 85, 247);
        doc.text('📋 DETALLE DE PEDIDOS', margin, yPos);
        
        yPos += 10;
        doc.setFontSize(9);
        doc.setTextColor(0, 0, 0);
        
        // Tabla de pedidos
        orders.slice(0, 30).forEach(order => {
            if (yPos > 270) {
                doc.addPage();
                yPos = 20;
            }
            
            doc.setFont(undefined, 'bold');
            doc.text('Pedido #' + order.id, margin, yPos);
            doc.setFont(undefined, 'normal');
            doc.text(order.date + ' ' + order.time, margin + 40, yPos);
            doc.text('Mesa ' + order.table, margin + 100, yPos);
            doc.text(order.waiter, margin + 130, yPos);
            doc.setFont(undefined, 'bold');
            doc.text('Bs. ' + order.total.toFixed(2), margin + 160, yPos);
            doc.setFont(undefined, 'normal');
            
            yPos += 5;
        });
        
        // PIE DE PÁGINA
        const totalPages = doc.internal.getNumberOfPages();
        for (let i = 1; i <= totalPages; i++) {
            doc.setPage(i);
            doc.setFontSize(8);
            doc.setTextColor(150, 150, 150);
            doc.text('BOHEMIA FOOD & DRINKS - Sistema de Gestión', pageWidth / 2, doc.internal.pageSize.getHeight() - 10, { align: 'center' });
            doc.text('Página ' + i + ' de ' + totalPages, pageWidth - margin, doc.internal.pageSize.getHeight() - 10, { align: 'right' });
        }
        
        // GUARDAR PDF
        const fileName = 'BOHEMIA_Informe_' + periodName.replace(/\s+/g, '_') + '.pdf';
        doc.save(fileName);
        
        showNotification('✓ Informe generado exitosamente');

    } catch(error) {
        console.error('Error al generar PDF:', error);
        showNotification('❌ Error al generar PDF');
    }
}

// ==================== CANTIDAD EN CARRITO (±) ====================
function changeQty(itemId, delta) {
    const item = currentCart.find(i => i.id === itemId);
    if (!item) return;
    item.quantity += delta;
    if (item.quantity <= 0) {
        currentCart = currentCart.filter(i => i.id !== itemId);
        showNotification('✓ Producto eliminado');
    }
    renderCart();
}

// ==================== RIPPLE EFFECT ====================
document.addEventListener('click', function(e) {
    const target = e.target.closest('button, .role-card, .report-card');
    if (!target) return;

    const ripple = document.createElement('span');
    ripple.className = 'ripple-effect';

    const rect = target.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    ripple.style.width  = ripple.style.height = size + 'px';
    ripple.style.left   = (e.clientX - rect.left - size / 2) + 'px';
    ripple.style.top    = (e.clientY - rect.top  - size / 2) + 'px';

    const pos = getComputedStyle(target).position;
    if (pos === 'static') target.style.position = 'relative';
    target.style.overflow = 'hidden';
    target.appendChild(ripple);
    setTimeout(() => ripple.remove(), 700);
}, true);

// ==================== CURSOR GLOW ====================
(function initCursorGlow() {
    const glow = document.getElementById('cursorGlow');
    if (!glow) return;
    document.addEventListener('mousemove', e => {
        glow.style.left = e.clientX + 'px';
        glow.style.top  = e.clientY + 'px';
    });
})();
