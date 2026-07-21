/* ==========================================================================
   The Royal Fashion Hub — Shop Owner Module
   Owners manage only their own products and see orders containing them.
   ========================================================================== */

let ownerUser;

function pageInit(){
  ownerUser = requireAuth(["owner"]);
  if (!ownerUser) return;

  document.getElementById("ownerHello").textContent = ownerUser.shopName || (ownerUser.name + "'s Shop");
  renderStats();
  renderProducts();
  renderOrders();

  document.querySelectorAll(".tab-row button").forEach(b => b.addEventListener("click", () => {
    document.querySelectorAll(".tab-row button").forEach(x => x.classList.remove("active"));
    b.classList.add("active");
    ["products","orders"].forEach(t => document.getElementById(t+"Tab").style.display = t===b.dataset.tab?"block":"none");
  }));
}

function renderStats(){
  const products = RFH.Products.byOwner(ownerUser.id);
  const orders = RFH.Orders.byOwner(ownerUser.id);
  const revenue = orders.reduce((s,o)=>s + o.items.reduce((si,i)=>si+i.price*i.qty,0), 0);
  const lowStock = products.filter(p => p.stock < 10).length;
  document.getElementById("ownerStatGrid").innerHTML = `
    <div class="stat-card"><div class="ic">🧥</div><b>${products.length}</b><span>My Products</span></div>
    <div class="stat-card"><div class="ic">📦</div><b>${orders.length}</b><span>Orders Received</span></div>
    <div class="stat-card"><div class="ic">💰</div><b>${fmt(revenue)}</b><span>Revenue Generated</span></div>
    <div class="stat-card"><div class="ic">⚠️</div><b>${lowStock}</b><span>Low Stock Items</span></div>`;
}

/* ---------------- My Products ---------------- */
function renderProducts(){
  const products = RFH.Products.byOwner(ownerUser.id);
  document.getElementById("productsTab").innerHTML = `
    <div class="panel">
      <div class="panel-head"><h3>My Products (${products.length})</h3><button class="btn btn-primary btn-sm" id="addProdBtn">+ Add Product</button></div>
      ${products.length ? `<table class="data-table"><thead><tr><th>Product</th><th>Category</th><th>Price</th><th>Stock</th><th>Actions</th></tr></thead>
      <tbody>${products.map(p => `<tr>
          <td style="display:flex;align-items:center;gap:10px"><img class="table-img" src="${p.images[0]}" onerror="imgFallback(this,'')">${p.name}</td>
          <td style="text-transform:capitalize">${p.category}</td>
          <td>${fmt(p.price)}</td>
          <td>${p.stock < 10 ? `<span class="status-pill status-Cancelled">${p.stock} left</span>` : p.stock}</td>
          <td><button class="btn btn-outline btn-sm" data-edit="${p.id}">Edit</button> <button class="btn btn-danger btn-sm" data-del="${p.id}">Delete</button></td>
        </tr>`).join("")}</tbody></table>` : `<p class="muted">You haven't listed any products yet.</p>`}
    </div>`;
  document.getElementById("addProdBtn").addEventListener("click", () => openProductModal());
  document.querySelectorAll("[data-edit]").forEach(b => b.addEventListener("click", () => openProductModal(RFH.Products.byId(b.dataset.edit))));
  document.querySelectorAll("[data-del]").forEach(b => b.addEventListener("click", () => {
    if (confirm("Remove this product from your shop?")){ RFH.Products.remove(b.dataset.del); toast("Product removed."); renderProducts(); renderStats(); }
  }));
}

function openProductModal(p){
  openModal(`
    <h3>${p ? "Edit Product" : "Add New Product"}</h3>
    <div class="field"><label>Name</label><input id="mName" value="${p?.name||''}"></div>
    <div class="field-row">
      <div class="field"><label>Category</label><select id="mCat">${RFH_CATEGORIES.map(c=>`<option value="${c.id}" ${p?.category===c.id?'selected':''}>${c.name}</option>`).join("")}</select></div>
      <div class="field"><label>Stock</label><input type="number" id="mStock" value="${p?.stock??20}"></div>
    </div>
    <div class="field-row">
      <div class="field"><label>Price (₹)</label><input type="number" id="mPrice" value="${p?.price||''}"></div>
      <div class="field"><label>MRP (₹)</label><input type="number" id="mMrp" value="${p?.mrp||''}"></div>
    </div>
    <div class="field"><label>Image URL</label><input id="mImg" value="${p?.images?.[0]||''}" placeholder="https://images.unsplash.com/..."></div>
    <div class="field"><label>Sizes (comma separated)</label><input id="mSizes" value="${p?.sizes?.join(', ')||'S, M, L, XL'}"></div>
    <div class="field"><label>Description</label><textarea id="mDesc" rows="3">${p?.desc||''}</textarea></div>
    <button class="btn btn-primary btn-block" id="saveProdBtn">${p ? "Save Changes" : "Add Product"}</button>
  `);
  document.getElementById("saveProdBtn").addEventListener("click", () => {
    const data = {
      name: document.getElementById("mName").value.trim(),
      category: document.getElementById("mCat").value,
      ownerId: ownerUser.id,
      price: Number(document.getElementById("mPrice").value)||0,
      mrp: Number(document.getElementById("mMrp").value)||0,
      stock: Number(document.getElementById("mStock").value)||0,
      images: [document.getElementById("mImg").value.trim() || "https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?auto=format&fit=crop&w=600&h=750&q=80"],
      sizes: document.getElementById("mSizes").value.split(",").map(s=>s.trim()).filter(Boolean),
      colors: p?.colors?.length ? p.colors : ["Default"],
      desc: document.getElementById("mDesc").value.trim()
    };
    if (!data.name || !data.price){ toast("Please fill in name and price.", "err"); return; }
    if (p) RFH.Products.update(p.id, data); else RFH.Products.create(data);
    toast(p ? "Product updated." : "Product added to your shop.");
    closeModal(); renderProducts(); renderStats();
  });
}

/* ---------------- Orders containing my products ---------------- */
function renderOrders(){
  const orders = RFH.Orders.byOwner(ownerUser.id);
  document.getElementById("ordersTab").innerHTML = `
    <div class="panel">
      <div class="panel-head"><h3>Orders Containing My Products (${orders.length})</h3></div>
      ${orders.length ? `<table class="data-table"><thead><tr><th>Order ID</th><th>Customer</th><th>My Items</th><th>Amount</th><th>Status</th></tr></thead>
      <tbody>${orders.map(o => {
        const cust = RFH.Users.byId(o.userId);
        const amt = o.items.reduce((s,i)=>s+i.price*i.qty,0);
        return `<tr>
          <td><b>#${o.id}</b><br><span class="muted">${new Date(o.createdAt).toLocaleDateString("en-IN")}</span></td>
          <td>${cust ? cust.name : "Guest"}</td>
          <td>${o.items.map(i=>`${i.name} ×${i.qty}`).join(", ")}</td>
          <td>${fmt(amt)}</td>
          <td><span class="status-pill status-${o.status.replace(/\s/g,'-')}">${o.status}</span></td>
        </tr>`;
      }).join("")}</tbody></table>` : `<p class="muted">No orders yet for your products.</p>`}
    </div>`;
}
