const categories = ["猪肉类", "牛肉类", "家禽类", "海鲜类", "蔬菜类", "汤类"];

const menu = [
  {
    id: "hongshao-paigu",
    name: "红烧排骨",
    category: "猪肉类",
    price: 42,
    image: "assets/hongshao-paigu.png",
    desc: "排骨小火收汁，酱香浓郁，肉香里带一点回甜。"
  },
  {
    id: "lajiao-chaorou",
    name: "辣椒炒肉",
    category: "猪肉类",
    price: 36,
    image: "assets/lajiao-chaorou.png",
    desc: "青红椒爆香薄肉片，镬气足，咸鲜下饭。"
  },
  {
    id: "qingjiao-niurousi",
    name: "青椒牛肉丝",
    category: "牛肉类",
    price: 46,
    image: "assets/qingjiao-niurousi.png",
    desc: "牛肉丝滑嫩，青椒清香爽口，火候利落。"
  },
  {
    id: "fanqie-tudou-niunan",
    name: "番茄土豆炖牛腩",
    category: "牛肉类",
    price: 52,
    image: "assets/fanqie-tudou-niunan.png",
    desc: "牛腩炖到软烂，番茄汤底酸香，土豆绵密。"
  },
  {
    id: "maodou-shaoji",
    name: "毛豆烧鸡",
    category: "家禽类",
    price: 42,
    image: "assets/maodou-shaoji.png",
    desc: "鸡块焖入味，毛豆清甜，家常但很耐吃。"
  },
  {
    id: "dapanji",
    name: "大盘鸡",
    category: "家禽类",
    price: 58,
    image: "assets/dapanji.png",
    desc: "鸡块、土豆和青椒一锅炖香，酱汁浓厚。"
  },
  {
    id: "jichi-jizhua-bao",
    name: "鸡翅鸡爪煲",
    category: "家禽类",
    price: 49,
    image: "assets/jichi-jizhua-bao.png",
    desc: "鸡翅软嫩，鸡爪糯弹，汤汁适合拌饭。"
  },
  {
    id: "youmen-ji",
    name: "油焖鸡",
    category: "家禽类",
    price: 46,
    image: "assets/youmen-ji.png",
    desc: "鸡块油焖到酱香入味，红亮浓香，肉质软嫩。"
  },
  {
    id: "youcu-baodan",
    name: "油醋爆蛋",
    category: "家禽类",
    price: 26,
    image: "assets/youcu-baodan.png",
    desc: "煎蛋吸满油醋汁，酸香开胃，边缘焦香。"
  },
  {
    id: "tangcu-hebaodan",
    name: "糖醋荷包蛋",
    category: "家禽类",
    price: 26,
    image: "assets/tangcu-hebaodan.png",
    desc: "荷包蛋边缘焦香，裹上糖醋汁，酸甜开胃。"
  },
  {
    id: "lajiao-chao-jidan",
    name: "辣椒炒鸡蛋",
    category: "家禽类",
    price: 24,
    image: "assets/lajiao-chao-jidan.png",
    desc: "鸡蛋蓬松，辣椒脆香，简单却很下饭。"
  },
  {
    id: "fanqie-chaodan",
    name: "番茄炒蛋",
    category: "家禽类",
    price: 24,
    image: "assets/fanqie-chaodan.png",
    desc: "番茄酸甜，鸡蛋软嫩，是最稳的家常味。"
  },
  {
    id: "jiuhuang-chaodan",
    name: "韭黄炒蛋",
    category: "家禽类",
    price: 28,
    image: "assets/jiuhuang-chaodan.png",
    desc: "韭黄清香，蛋香温柔，口味清爽不腻。"
  },
  {
    id: "qingzheng-pangxie",
    name: "清蒸螃蟹",
    category: "海鲜类",
    price: 68,
    image: "assets/qingzheng-pangxie.png",
    desc: "螃蟹清蒸保留鲜甜，蘸姜醋刚刚好。"
  },
  {
    id: "xiangla-pangxie",
    name: "香辣蟹",
    category: "海鲜类",
    price: 78,
    image: "assets/xiangla-pangxie.png",
    desc: "蟹块裹满香辣酱汁，鲜香热烈，越啃越香。"
  },
  {
    id: "baizhuo-daxia",
    name: "白灼大虾",
    category: "海鲜类",
    price: 56,
    image: "assets/baizhuo-daxia.png",
    desc: "大虾白灼，鲜甜弹牙，口味清爽。"
  },
  {
    id: "hongshao-daxia",
    name: "红烧大虾",
    category: "海鲜类",
    price: 58,
    image: "assets/hongshao-daxia.png",
    desc: "虾壳烧出红亮酱汁，咸鲜浓香。"
  },
  {
    id: "ningmeng-xia",
    name: "柠檬虾",
    category: "海鲜类",
    price: 54,
    image: "assets/ningmeng-xia.png",
    desc: "柠檬清香带微酸，虾肉爽口，适合开胃。"
  },
  {
    id: "lachao-huage",
    name: "辣炒花蛤",
    category: "海鲜类",
    price: 42,
    image: "assets/lachao-huage.png",
    desc: "花蛤鲜嫩，辣香入味，汤汁也很鲜。"
  },
  {
    id: "jiaobai-chaorou",
    name: "茭白炒肉丝",
    category: "蔬菜类",
    price: 32,
    image: "assets/jiaobai-chaorou.png",
    desc: "茭白清甜配肉丝，爽脆又有肉香。"
  },
  {
    id: "dun-doujiao",
    name: "炖豆角",
    category: "蔬菜类",
    price: 28,
    image: "assets/dun-doujiao.png",
    desc: "豆角炖到软糯入味，带一点朴实锅气。"
  },
  {
    id: "chao-baocai",
    name: "炒包菜",
    category: "蔬菜类",
    price: 24,
    image: "assets/chao-baocai.png",
    desc: "包菜大火快炒，脆甜清爽，油润不腻。"
  },
  {
    id: "qingchao-xiancai",
    name: "清炒苋菜",
    category: "蔬菜类",
    price: 24,
    image: "assets/qingchao-xiancai.png",
    desc: "苋菜鲜嫩，蒜香轻轻提味，颜色漂亮。"
  },
  {
    id: "supai-huanggua",
    name: "素拍黄瓜",
    category: "蔬菜类",
    price: 18,
    image: "assets/supai-huanggua.png",
    desc: "黄瓜拍碎拌香，清脆开胃，解腻正好。"
  },
  {
    id: "qingchao-sigua",
    name: "清炒丝瓜",
    category: "蔬菜类",
    price: 25,
    image: "assets/qingchao-sigua.png",
    desc: "丝瓜清甜滑嫩，简单清炒就很舒服。"
  },
  {
    id: "muer-qingsun",
    name: "木耳青笋",
    category: "蔬菜类",
    price: 28,
    image: "assets/muer-qingsun.png",
    desc: "木耳爽脆，青笋清香，清淡但有层次。"
  },
  {
    id: "hongshao-qiezi",
    name: "红烧茄子",
    category: "蔬菜类",
    price: 26,
    image: "assets/hongshao-qiezi.png",
    desc: "茄子烧到软糯入味，酱汁红亮浓香，家常下饭。"
  },
  {
    id: "xiaoxiangge-qiezi-bao",
    name: "潇湘阁茄子煲",
    category: "蔬菜类",
    price: 36,
    image: "assets/xiaoxiangge-qiezi-bao.png",
    desc: "茄子煲软糯热辣，蒜香浓郁，酱汁适合拌饭。"
  },
  {
    id: "fanqie-dantang",
    name: "番茄蛋汤",
    category: "汤类",
    price: 18,
    image: "assets/fanqie-dantang.png",
    desc: "番茄酸甜，蛋花柔软，一碗热汤很熨帖。"
  },
  {
    id: "sigua-dantang",
    name: "丝瓜蛋汤",
    category: "汤类",
    price: 18,
    image: "assets/sigua-dantang.png",
    desc: "丝瓜清甜，蛋花柔软，汤色清亮舒服。"
  }
];

function removeLegacyStatusBars() {
  document.querySelectorAll(".status-bar").forEach((node) => node.remove());
}

removeLegacyStatusBars();

const state = {
  activeTab: "menu",
  activeCategory: categories[0],
  cart: load("kitchen-cart", {}),
  orders: load("kitchen-orders", [])
};

const el = {
  categoryTabs: document.getElementById("category-tabs"),
  menuList: document.getElementById("menu-list"),
  ordersList: document.getElementById("orders-list"),
  cartBar: document.getElementById("cart-bar"),
  cartOpen: document.getElementById("cart-open"),
  cartCount: document.getElementById("cart-count"),
  cartTotal: document.getElementById("cart-total"),
  quickCheckout: document.getElementById("quick-checkout"),
  cartSheet: document.getElementById("cart-sheet"),
  sheetBackdrop: document.getElementById("sheet-backdrop"),
  sheetSummary: document.getElementById("sheet-summary"),
  cartItems: document.getElementById("cart-items"),
  sheetCheckout: document.getElementById("sheet-checkout"),
  clearCart: document.getElementById("clear-cart"),
  toast: document.getElementById("toast")
};

function load(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}

function save() {
  localStorage.setItem("kitchen-cart", JSON.stringify(state.cart));
  localStorage.setItem("kitchen-orders", JSON.stringify(state.orders));
}

function money(value) {
  return `¥${value}`;
}

function cartEntries() {
  return Object.entries(state.cart)
    .map(([id, qty]) => ({ dish: menu.find((item) => item.id === id), qty }))
    .filter((entry) => entry.dish && entry.qty > 0);
}

function cartCount() {
  return cartEntries().reduce((sum, entry) => sum + entry.qty, 0);
}

function cartTotal() {
  return cartEntries().reduce((sum, entry) => sum + entry.dish.price * entry.qty, 0);
}

function setCategory(category) {
  state.activeCategory = category;
  renderMenu();
}

function addDish(id) {
  state.cart[id] = (state.cart[id] || 0) + 1;
  save();
  renderAll();
  showToast("已加入购物车");
}

function changeQty(id, delta) {
  const nextQty = (state.cart[id] || 0) + delta;
  if (nextQty <= 0) {
    delete state.cart[id];
  } else {
    state.cart[id] = nextQty;
  }
  save();
  renderAll();
}

function clearCart() {
  state.cart = {};
  save();
  closeCart();
  renderAll();
}

function checkout() {
  const entries = cartEntries();
  if (!entries.length) {
    showToast("先选几道菜吧");
    return;
  }

  const order = {
    id: Date.now().toString(),
    createdAt: new Date().toISOString(),
    items: entries.map(({ dish, qty }) => ({
      id: dish.id,
      name: dish.name,
      price: dish.price,
      image: dish.image,
      qty
    })),
    total: cartTotal(),
    count: cartCount(),
    status: "已完成"
  };

  state.orders = [order, ...state.orders];
  state.cart = {};
  save();
  closeCart();
  switchTab("orders");
  showToast("下单成功");
  renderAll();
}

function reorder(orderId) {
  const order = state.orders.find((item) => item.id === orderId);
  if (!order) return;
  order.items.forEach((item) => {
    state.cart[item.id] = (state.cart[item.id] || 0) + item.qty;
  });
  save();
  switchTab("menu");
  renderAll();
  openCart();
  showToast("已加入本次点单");
}

function deleteOrder(orderId) {
  const beforeCount = state.orders.length;
  state.orders = state.orders.filter((item) => item.id !== orderId);
  if (state.orders.length === beforeCount) return;
  save();
  renderOrders();
  showToast("订单已删除");
}

function switchTab(tab) {
  state.activeTab = tab;
  document.querySelectorAll(".screen").forEach((screen) => {
    screen.classList.toggle("is-active", screen.id === `${tab}-screen`);
  });
  document.querySelectorAll(".bottom-tab").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.tab === tab);
  });
  if (tab === "orders") closeCart();
}

function openCart() {
  if (!cartCount()) return;
  el.cartSheet.classList.add("is-open");
  el.cartSheet.setAttribute("aria-hidden", "false");
  el.sheetBackdrop.hidden = false;
}

function closeCart() {
  el.cartSheet.classList.remove("is-open");
  el.cartSheet.setAttribute("aria-hidden", "true");
  el.sheetBackdrop.hidden = true;
}

let toastTimer;
function showToast(message) {
  window.clearTimeout(toastTimer);
  el.toast.textContent = message;
  el.toast.classList.add("is-visible");
  toastTimer = window.setTimeout(() => {
    el.toast.classList.remove("is-visible");
  }, 1500);
}

function formatTime(iso) {
  const date = new Date(iso);
  const pad = (num) => String(num).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

function formatCategoryLabel(category) {
  return category.replace(/类$/, "");
}

function renderCategories() {
  el.categoryTabs.innerHTML = categories
    .map((category) => {
      const active = category === state.activeCategory ? " is-active" : "";
      return `<button class="category-tab${active}" type="button" data-category="${category}">${formatCategoryLabel(category)}</button>`;
    })
    .join("");
}

function renderMenu() {
  renderCategories();
  const dishes = menu.filter((dish) => dish.category === state.activeCategory);
  el.menuList.innerHTML = dishes
    .map((dish) => {
      const qty = state.cart[dish.id] || 0;
      const qtyClass = qty ? " has-qty" : "";
      const qtyAttr = qty ? ` data-qty="${qty}"` : "";
      return `
        <article class="dish-card">
          <img class="dish-photo" src="${dish.image}" alt="${dish.name}" width="88" height="88" loading="lazy" decoding="async" />
          <div class="dish-info">
            <h2>${dish.name}</h2>
            <p>${dish.desc}</p>
            <span class="dish-price">${money(dish.price)}</span>
          </div>
          <button class="add-button${qtyClass}" type="button" data-add="${dish.id}"${qtyAttr} aria-label="添加${dish.name}">+</button>
        </article>
      `;
    })
    .join("");
}

function renderCart() {
  const entries = cartEntries();
  const count = cartCount();
  const total = cartTotal();

  el.cartBar.classList.toggle("is-visible", count > 0 && state.activeTab === "menu");
  el.cartCount.textContent = count;
  el.cartTotal.textContent = money(total);
  el.sheetSummary.textContent = `${count} 道菜`;
  el.sheetCheckout.textContent = `确认下单 · ${money(total)}`;

  if (!entries.length) {
    closeCart();
    el.cartItems.innerHTML = "";
    return;
  }

  el.cartItems.innerHTML = entries
    .map(({ dish, qty }) => `
      <article class="cart-row">
        <img src="${dish.image}" alt="${dish.name}" width="52" height="52" loading="lazy" decoding="async" />
        <div>
          <h3>${dish.name}</h3>
          <p>${money(dish.price)}</p>
        </div>
        <div class="qty-controls" aria-label="${dish.name}数量">
          <button class="qty-button minus" type="button" data-dec="${dish.id}" aria-label="减少${dish.name}">−</button>
          <span>${qty}</span>
          <button class="qty-button" type="button" data-inc="${dish.id}" aria-label="增加${dish.name}">+</button>
        </div>
      </article>
    `)
    .join("");
}

function renderOrders() {
  if (!state.orders.length) {
    el.ordersList.innerHTML = `
      <article class="empty-state">
        <div>
          <h2>还没有订单</h2>
          <p>在点餐页选好菜并确认下单后，记录会自动保存到这里。</p>
        </div>
      </article>
    `;
    return;
  }

  el.ordersList.innerHTML = state.orders
    .map((order) => {
      const photos = order.items
        .slice(0, 3)
        .map((item) => `<img src="${item.image}" alt="${item.name}" width="40" height="40" loading="lazy" decoding="async" />`)
        .join("");
      return `
        <article class="order-swipe" data-order-row="${order.id}">
          <button class="order-delete" type="button" data-delete-order="${order.id}" aria-label="删除订单" aria-hidden="true" tabindex="-1">删除</button>
          <div class="order-card" data-order-card="${order.id}">
            <div class="order-top">
              <span class="order-time">${formatTime(order.createdAt)}</span>
              <span class="order-status">${order.status}</span>
            </div>
            <div class="order-compact-row">
              <div class="order-photos">${photos}</div>
              <div class="order-bottom">
                <span class="order-meta">共${order.count}件 <span class="order-total">合计 <b>${money(order.total)}</b></span></span>
                <button class="reorder-button" type="button" data-reorder="${order.id}">再来一单</button>
              </div>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

const ORDER_DELETE_WIDTH = 76;
let orderSwipe = null;
let suppressOrderClick = false;

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function setOrderSwipeOffset(row, offset) {
  const isOpen = offset <= -ORDER_DELETE_WIDTH;
  const deleteButton = row.querySelector(".order-delete");
  row.style.setProperty("--swipe-offset", `${offset}px`);
  row.classList.toggle("is-open", isOpen);
  if (deleteButton) {
    deleteButton.tabIndex = isOpen ? 0 : -1;
    deleteButton.setAttribute("aria-hidden", isOpen ? "false" : "true");
  }
}

function closeOpenOrderRows(exceptRow) {
  document.querySelectorAll(".order-swipe.is-open").forEach((row) => {
    if (row === exceptRow) return;
    setOrderSwipeOffset(row, 0);
  });
}

function startOrderSwipe(event) {
  const card = event.target.closest(".order-card");
  if (!card || !el.ordersList.contains(card) || event.target.closest("button")) return;

  const row = card.closest(".order-swipe");
  const isOpen = row.classList.contains("is-open");
  closeOpenOrderRows(row);

  orderSwipe = {
    row,
    card,
    startX: event.clientX,
    startY: event.clientY,
    startOffset: isOpen ? -ORDER_DELETE_WIDTH : 0,
    offset: isOpen ? -ORDER_DELETE_WIDTH : 0,
    dragging: false,
    pointerId: event.pointerId
  };

  card.setPointerCapture?.(event.pointerId);
}

function moveOrderSwipe(event) {
  if (!orderSwipe || event.pointerId !== orderSwipe.pointerId) return;

  const dx = event.clientX - orderSwipe.startX;
  const dy = event.clientY - orderSwipe.startY;
  const absX = Math.abs(dx);
  const absY = Math.abs(dy);

  if (!orderSwipe.dragging && absX < 6) return;
  if (!orderSwipe.dragging && absY > absX) return;

  orderSwipe.dragging = true;
  orderSwipe.row.classList.add("is-dragging");
  event.preventDefault();

  const nextOffset = clamp(orderSwipe.startOffset + dx, -ORDER_DELETE_WIDTH, 0);
  orderSwipe.offset = nextOffset;
  orderSwipe.row.style.setProperty("--swipe-offset", `${nextOffset}px`);
  orderSwipe.row.classList.remove("is-open");
}

function finishOrderSwipe(event) {
  if (!orderSwipe || event.pointerId !== orderSwipe.pointerId) return;

  const dx = event.clientX - orderSwipe.startX;
  const shouldOpen = orderSwipe.dragging && (orderSwipe.offset < -ORDER_DELETE_WIDTH / 2 || dx < -26);

  orderSwipe.row.classList.remove("is-dragging");
  setOrderSwipeOffset(orderSwipe.row, shouldOpen ? -ORDER_DELETE_WIDTH : 0);

  if (orderSwipe.dragging) {
    suppressOrderClick = true;
    window.setTimeout(() => {
      suppressOrderClick = false;
    }, 0);
  } else if (orderSwipe.row.classList.contains("is-open")) {
    setOrderSwipeOffset(orderSwipe.row, 0);
  }

  orderSwipe = null;
}

function renderAll() {
  renderMenu();
  renderCart();
  renderOrders();
}

document.addEventListener("click", (event) => {
  if (suppressOrderClick && event.target.closest(".order-swipe")) {
    event.preventDefault();
    return;
  }

  const target = event.target.closest("button");
  if (!target) {
    if (!event.target.closest(".order-swipe")) closeOpenOrderRows();
    return;
  }

  if (target.dataset.deleteOrder) deleteOrder(target.dataset.deleteOrder);
  if (target.dataset.category) setCategory(target.dataset.category);
  if (target.dataset.add) addDish(target.dataset.add);
  if (target.dataset.inc) changeQty(target.dataset.inc, 1);
  if (target.dataset.dec) changeQty(target.dataset.dec, -1);
  if (target.dataset.reorder) reorder(target.dataset.reorder);
  if (target.dataset.tab) switchTab(target.dataset.tab);
});

el.ordersList.addEventListener("pointerdown", startOrderSwipe);
el.ordersList.addEventListener("pointermove", moveOrderSwipe);
el.ordersList.addEventListener("pointerup", finishOrderSwipe);
el.ordersList.addEventListener("pointercancel", finishOrderSwipe);

el.cartOpen.addEventListener("click", openCart);
el.quickCheckout.addEventListener("click", checkout);
el.sheetBackdrop.addEventListener("click", closeCart);
el.sheetCheckout.addEventListener("click", checkout);
el.clearCart.addEventListener("click", clearCart);

renderAll();
