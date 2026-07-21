/* ==========================================================================
   The Royal Fashion Hub — Store
   A tiny localStorage-backed "database" that stands in for a real backend.
   Every module (Admin / Shop Owner / Customer) reads and writes through here.
   ========================================================================== */

const RFH = (() => {
  const KEYS = {
    users: "rfh_users",
    products: "rfh_products",
    orders: "rfh_orders",
    cart: "rfh_cart",
    favorites: "rfh_favorites",
    session: "rfh_session",
    messages: "rfh_messages",
    theme: "rfh_theme"
  };

  function seedOnce() {
    if (!localStorage.getItem(KEYS.users)) {
      localStorage.setItem(KEYS.users, JSON.stringify(RFH_SEED_USERS));
    }
    if (!localStorage.getItem(KEYS.products)) {
      localStorage.setItem(KEYS.products, JSON.stringify(RFH_PRODUCTS));
    }
    if (!localStorage.getItem(KEYS.orders)) {
      localStorage.setItem(KEYS.orders, JSON.stringify([]));
    }
    if (!localStorage.getItem(KEYS.messages)) {
      localStorage.setItem(KEYS.messages, JSON.stringify([]));
    }
    if (!localStorage.getItem(KEYS.cart)) {
      localStorage.setItem(KEYS.cart, JSON.stringify({}));
    }
    if (!localStorage.getItem(KEYS.favorites)) {
      localStorage.setItem(KEYS.favorites, JSON.stringify({}));
    }
  }

  const read = (k) => JSON.parse(localStorage.getItem(k) || "null");
  const write = (k, v) => localStorage.setItem(k, JSON.stringify(v));
  const uid = (prefix) => prefix + "_" + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

  /* ---------------- Users / Auth ---------------- */
  const Users = {
    all: () => read(KEYS.users) || [],
    save: (list) => write(KEYS.users, list),
    byEmail: (email) => Users.all().find(u => u.email.toLowerCase() === String(email).toLowerCase()),
    byId: (id) => Users.all().find(u => u.id === id),
    register: ({ name, email, password, phone, role = "customer" }) => {
      if (Users.byEmail(email)) throw new Error("An account with this email already exists.");
      const user = { id: uid("user"), name, email, password, phone, role, addresses: [] };
      const list = Users.all(); list.push(user); Users.save(list);
      return user;
    },
    update: (id, patch) => {
      const list = Users.all();
      const i = list.findIndex(u => u.id === id);
      if (i === -1) return null;
      list[i] = { ...list[i], ...patch };
      Users.save(list);
      return list[i];
    },
    remove: (id) => Users.save(Users.all().filter(u => u.id !== id))
  };

  const Session = {
    login: (email, password) => {
      const user = Users.byEmail(email);
      if (!user || user.password !== password) throw new Error("Invalid email or password.");
      write(KEYS.session, { userId: user.id });
      return user;
    },
    logout: () => localStorage.removeItem(KEYS.session),
    current: () => {
      const s = read(KEYS.session);
      if (!s) return null;
      return Users.byId(s.userId) || null;
    }
  };

  /* ---------------- Products ---------------- */
  const Products = {
    all: () => read(KEYS.products) || [],
    save: (list) => write(KEYS.products, list),
    byId: (id) => Products.all().find(p => p.id === id),
    byOwner: (ownerId) => Products.all().filter(p => p.ownerId === ownerId),
    create: (data) => {
      const list = Products.all();
      const p = { id: uid("p"), rating: 4.0, reviews: 0, images: [], sizes: [], colors: [], ...data };
      list.push(p); Products.save(list);
      return p;
    },
    update: (id, patch) => {
      const list = Products.all();
      const i = list.findIndex(p => p.id === id);
      if (i === -1) return null;
      list[i] = { ...list[i], ...patch };
      Products.save(list);
      return list[i];
    },
    remove: (id) => Products.save(Products.all().filter(p => p.id !== id))
  };

  /* ---------------- Cart (per-user) ---------------- */
  const Cart = {
    _all: () => read(KEYS.cart) || {},
    get: (userId) => Cart._all()[userId] || [],
    set: (userId, items) => { const all = Cart._all(); all[userId] = items; write(KEYS.cart, all); },
    add: (userId, item) => {
      const items = Cart.get(userId);
      const existing = items.find(i => i.productId === item.productId && i.size === item.size && i.color === item.color);
      if (existing) existing.qty += item.qty;
      else items.push(item);
      Cart.set(userId, items);
      return items;
    },
    updateQty: (userId, index, qty) => {
      const items = Cart.get(userId);
      if (items[index]) items[index].qty = Math.max(1, qty);
      Cart.set(userId, items);
      return items;
    },
    removeAt: (userId, index) => {
      const items = Cart.get(userId);
      items.splice(index, 1);
      Cart.set(userId, items);
      return items;
    },
    clear: (userId) => Cart.set(userId, []),
    count: (userId) => Cart.get(userId).reduce((n, i) => n + i.qty, 0)
  };

  /* ---------------- Favorites (per-user) ---------------- */
  const Favorites = {
    _all: () => read(KEYS.favorites) || {},
    get: (userId) => Favorites._all()[userId] || [],
    toggle: (userId, productId) => {
      const all = Favorites._all();
      const list = all[userId] || [];
      const i = list.indexOf(productId);
      if (i === -1) list.push(productId); else list.splice(i, 1);
      all[userId] = list; write(KEYS.favorites, all);
      return list;
    },
    has: (userId, productId) => Favorites.get(userId).includes(productId)
  };

  /* ---------------- Orders ---------------- */
  const Orders = {
    all: () => read(KEYS.orders) || [],
    save: (list) => write(KEYS.orders, list),
    byUser: (userId) => Orders.all().filter(o => o.userId === userId).sort((a, b) => b.createdAt - a.createdAt),
    byOwner: (ownerId) => Orders.all()
      .map(o => ({ ...o, items: o.items.filter(i => i.ownerId === ownerId) }))
      .filter(o => o.items.length)
      .sort((a, b) => b.createdAt - a.createdAt),
    byId: (id) => Orders.all().find(o => o.id === id),
    create: (order) => {
      const list = Orders.all();
      const o = {
        id: "RFH" + Date.now().toString().slice(-8),
        status: "Placed",
        createdAt: Date.now(),
        ...order
      };
      list.push(o); Orders.save(list);
      return o;
    },
    updateStatus: (id, status) => {
      const list = Orders.all();
      const i = list.findIndex(o => o.id === id);
      if (i === -1) return null;
      list[i].status = status;
      Orders.save(list);
      return list[i];
    }
  };

  /* ---------------- Contact messages ---------------- */
  const Messages = {
    all: () => read(KEYS.messages) || [],
    create: (msg) => {
      const list = Messages.all();
      list.push({ id: uid("msg"), createdAt: Date.now(), ...msg });
      write(KEYS.messages, list);
    }
  };

  /* ---------------- Theme ---------------- */
  const Theme = {
    get: () => localStorage.getItem(KEYS.theme) || "light",
    set: (t) => localStorage.setItem(KEYS.theme, t)
  };

  seedOnce();

  return { Users, Session, Products, Cart, Favorites, Orders, Messages, Theme, uid };
})();
