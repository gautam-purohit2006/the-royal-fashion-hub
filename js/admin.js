/* ==========================================================================
   The Royal Fashion Hub — Admin Module
   Full store oversight: orders, products, users/owners, contact messages.
   ========================================================================== */

let adminUser;

function pageInit(){
  adminUser = requireAuth(["admin"]);
  if (!adminUser) return;

  renderStats();
  renderOrders();
  renderProducts();
  renderUsers();
  renderMessages();

  document.querySelectorAll(".tab-row button").forEach(b => b.addEventListener("click", () => {
    document.querySelectorAll(".tab-row button").forEach(x => x.classList.remove("active"));
    b.classList.add("active");
    ["orders","products","users","messages"].forEach(t => document.getElementById(t+"Tab").style.display = t===b.dataset.tab?"block":"none");
  }));
}

function renderStats(){
  const orders = RFH.Orders.all();
  const revenue = orders.reduce((s,o)=>s+o.total,0);
  const products = RFH.Products.all();
  const users = RFH.Users.all();
  document.getElementById("statGrid").innerHTML = `
    <div class="stat-card"><div class="ic">💰</div><b>${fmt(revenue)}</b><span>Total Revenue</span></div>
    <div class="stat-card"><div class="ic">📦</div><b>${orders.length}</b><span>Orders Placed</span></div>
    <div class="stat-card"><div class="ic">🧥</div><b>${products.length}</b><span>Products Listed</span></div>
    <div class="stat-card"><div class="ic">👥</div><b>${users.length}</b><span>Registered Users</span></div>`;
}

/* ---------------- Orders ---------------- */
function renderOrders(){
  const orders = RFH.Orders.all().sort((a,b)=>b.createdAt-a.createdAt);
  const statuses = ["Placed","Packed","Shipped","Out for Delivery","Delivered","Cancelled"];
  document.getElementById("ordersTab").innerHTML = `
    <div class="panel">
      <div class="panel-head"><h3>All Orders (${orders.length})</h3></div>
      ${orders.length ? `<table class="data-table"><thead><tr><th>Order ID</th><th>Customer</th><th>Items</th><th>Total</th><th>Payment</th><th>Status</th><th>Update</th></tr></thead>
      <tbody>${orders.map(o => {
        const cust = RFH.Users.byId(o.userId);
        return `<tr>
          <td><b>#${o.id}</b><br><span class="muted">${new Date(o.createdAt).toLocaleDateString("en-IN")}</span></td>
          <td>${cust ? cust.name : "Guest"}</td>
          <td>${o.items.length} item(s)</td>
          <td>${fmt(o.total)}</td>
          <td>${o.paymentMethod.toUpperCase()}</td>
          <td><span class="status-pill status-${o.status.replace(/\s/g,'-')}">${o.status}</span></td>
          <td><select data-order="${o.id}" class="sort-select">${statuses.map(s=>`<option ${s===o.status?'selected':''}>${s}</option>`).join("")}</select></td>
        </tr>`;
      }).join("")}</tbody></table>` : `<p class="muted">No orders placed yet.</p>`}
    </div>`;
  document.querySelectorAll("[data-order]").forEach(sel => sel.addEventListener("change", () => {
    RFH.Orders.updateStatus(sel.dataset.order, sel.value);
    toast(`Order #${sel.dataset.order} marked as ${sel.value}.`);
    renderStats();
  }));
}

/* ---------------- Products ---------------- */
function renderProducts(){
  const products = RFH.Products.all();
  document.getElementById("productsTab").innerHTML = `
    <div class="panel">
      <div class="panel-head"><h3>All Products (${products.length})</h3><button class="btn btn-primary btn-sm" id="addProdBtn">+ Add Product</button></div>
      <table class="data-table"><thead><tr><th>Product</th><th>Category</th><th>Owner</th><th>Price</th><th>Stock</th><th>Actions</th></tr></thead>
      <tbody>${products.map(p => {
        const owner = RFH.Users.byId(p.ownerId);
        return `<tr>
          <td style="display:flex;align-items:center;gap:10px"><img class="table-img" src="${p.images[0]}" onerror="imgFallback(this,'')">${p.name}</td>
          <td style="text-transform:capitalize">${p.category}</td>
          <td>${owner ? (owner.shopName||owner.name) : "—"}</td>
          <td>${fmt(p.price)}</td>
          <td>${p.stock}</td>
          <td><button class="btn btn-outline btn-sm" data-edit="${p.id}">Edit</button> <button class="btn btn-danger btn-sm" data-del="${p.id}">Delete</button></td>
        </tr>`;
      }).join("")}</tbody></table>
    </div>`;
  document.getElementById("addProdBtn").addEventListener("click", () => openProductModal());
  document.querySelectorAll("[data-edit]").forEach(b => b.addEventListener("click", () => openProductModal(RFH.Products.byId(b.dataset.edit))));
  document.querySelectorAll("[data-del]").forEach(b => b.addEventListener("click", () => {
    if (confirm("Remove this product from the catalogue?")){ RFH.Products.remove(b.dataset.del); toast("Product removed."); renderProducts(); renderStats(); }
  }));
}

function openProductModal(p){
  const owners = RFH.Users.all().filter(u => u.role === "owner");
  openModal(`
    <h3>${p ? "Edit Product" : "Add Product"}</h3>
    <div class="field"><label>Name</label><input id="mName" value="${p?.name||''}"></div>
    <div class="field-row">
      <div class="field"><label>Category</label><select id="mCat">${RFH_CATEGORIES.map(c=>`<option value="${c.id}" ${p?.category===c.id?'selected':''}>${c.name}</option>`).join("")}</select></div>
      <div class="field"><label>Owner</label><select id="mOwner">${owners.map(o=>`<option value="${o.id}" ${p?.ownerId===o.id?'selected':''}>${o.shopName||o.name}</option>`).join("")}</select></div>
    </div>
    <div class="field-row">
      <div class="field"><label>Price (₹)</label><input type="number" id="mPrice" value="${p?.price||''}"></div>
      <div class="field"><label>MRP (₹)</label><input type="number" id="mMrp" value="${p?.mrp||''}"></div>
    </div>
    <div class="field-row">
      <div class="field"><label>Stock</label><input type="number" id="mStock" value="${p?.stock??20}"></div>
      <div class="field"><label>Image URL</label><input id="mImg" value="${p?.images?.[0]||''}" placeholder="https://images.unsplash.com/..."></div>
    </div>
    <div class="field"><label>Sizes (comma separated)</label><input id="mSizes" value="${p?.sizes?.join(', ')||'S, M, L, XL'}"></div>
    <div class="field"><label>Description</label><textarea id="mDesc" rows="3">${p?.desc||''}</textarea></div>
    <div class="field"><label><input type="checkbox" id="mFeatured" ${p?.featured?'checked':''}> Featured on homepage</label></div>
    <button class="btn btn-primary btn-block" id="saveProdBtn">${p ? "Save Changes" : "Add Product"}</button>
  `);
  document.getElementById("saveProdBtn").addEventListener("click", () => {
    const data = {
      name: document.getElementById("mName").value.trim(),
      category: document.getElementById("mCat").value,
      ownerId: document.getElementById("mOwner").value,
      price: Number(document.getElementById("mPrice").value)||0,
      mrp: Number(document.getElementById("mMrp").value)||0,
      stock: Number(document.getElementById("mStock").value)||0,
      images: [document.getElementById("mImg").value.trim() || "https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?auto=format&fit=crop&w=600&h=750&q=80"],
      sizes: document.getElementById("mSizes").value.split(",").map(s=>s.trim()).filter(Boolean),
      colors: p?.colors?.length ? p.colors : ["Default"],
      desc: document.getElementById("mDesc").value.trim(),
      featured: document.getElementById("mFeatured").checked,
      recommended: p?.recommended || false
    };
    if (!data.name || !data.price){ toast("Please fill in name and price.", "err"); return; }
    if (p) RFH.Products.update(p.id, data); else RFH.Products.create(data);
    toast(p ? "Product updated." : "Product added.");
    closeModal(); renderProducts(); renderStats();
  });
}

/* ---------------- Users ---------------- */
function renderUsers(){
  const users = RFH.Users.all();
  document.getElementById("usersTab").innerHTML = `
    <div class="panel">
      <div class="panel-head"><h3>Users & Shop Owners (${users.length})</h3></div>
      <table class="data-table"><thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Phone</th><th>Actions</th></tr></thead>
      <tbody>${users.map(u => `<tr>
        <td>${u.name}</td><td>${u.email}</td>
        <td><span class="badge-role">${u.role}</span></td>
        <td>${u.phone||'—'}</td>
        <td>${u.id!==adminUser.id ? `<button class="btn btn-danger btn-sm" data-deluser="${u.id}">Remove</button>` : `<span class="muted">You</span>`}</td>
      </tr>`).join("")}</tbody></table>
    </div>`;
  document.querySelectorAll("[data-deluser]").forEach(b => b.addEventListener("click", () => {
    if (confirm("Remove this user account?")){ RFH.Users.remove(b.dataset.deluser); toast("User removed."); renderUsers(); renderStats(); }
  }));
}

/* ---------------- Messages ---------------- */
function renderMessages(){
  const msgs = RFH.Messages.all().sort((a,b)=>b.createdAt-a.createdAt);
  document.getElementById("messagesTab").innerHTML = `
    <div class="panel">
      <div class="panel-head"><h3>Contact Messages (${msgs.length})</h3></div>
      ${msgs.length ? msgs.map(m => `
        <div style="padding:14px 0;border-bottom:1px solid var(--border)">
          <div class="flex-between"><b>${m.name}</b><span class="muted">${new Date(m.createdAt).toLocaleString("en-IN")}</span></div>
          <div class="muted">${m.email} ${m.subject?`· ${m.subject}`:""}</div>
          <p style="margin-top:6px">${m.message}</p>
        </div>`).join("") : `<p class="muted">No messages yet.</p>`}
    </div>`;
}
