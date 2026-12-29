const demoProducts = [
  {name:"شاحن Type-C سريع", barcode:"100001", qty:18, unit:"قطعة"},
  {name:"سماعة بلوتوث", barcode:"100002", qty:7, unit:"قطعة"},
  {name:"كيبل آيفون", barcode:"100003", qty:0, unit:"قطعة"},
  {name:"حافظة موبايل", barcode:"100004", qty:24, unit:"قطعة"}
];

const moduleInfo = {
  products:["المنتجات والمخزون","ستتم إضافة إنشاء المنتجات وتعديلها والباركود والكميات والجرد في المرحلة الثانية."],
  sales:["المبيعات والفواتير","ستتم إضافة نقطة البيع وسلة المشتريات والفواتير والمدفوعات في مرحلة المبيعات."],
  customers:["الزبائن والديون","ستتم إضافة ملفات الزبائن وكشوف الحساب والديون والتسديدات."],
  warehouses:["إدارة المخازن","ستتم إضافة المخازن المتعددة والتحويلات والجرد بين المخازن."],
  suppliers:["الموردون والمشتريات","ستتم إضافة ملفات الموردين وفواتير الشراء ومستحقاتهم."],
  reports:["التقارير","ستتم إضافة تقارير المبيعات والأرباح والمصروفات وحركة المخزون."],
  warranty:["الضمان والصيانة","ستتم إضافة تتبع IMEI والضمان واستلام أجهزة الصيانة."],
  settings:["الإعدادات","ستتم إضافة النسخ الاحتياطي والاستعادة وإعدادات العملة والأجهزة."]
};

const $ = id => document.getElementById(id);
function readProducts(){
  try { return JSON.parse(localStorage.getItem("fs_products")) || demoProducts; }
  catch { return demoProducts; }
}
function renderSearch(query=""){
  const products = readProducts();
  const q = query.trim().toLowerCase();
  const found = q ? products.filter(p => p.name.toLowerCase().includes(q) || String(p.barcode).includes(q)) : [];
  $("searchResults").innerHTML = found.length
    ? found.map(p => `<div class="product-result"><span>${escapeHtml(p.name)} <small style="color:#888">(${escapeHtml(p.barcode)})</small></span><span class="stock">${p.qty} ${escapeHtml(p.unit || "قطعة")}</span></div>`).join("")
    : `<p class="empty">${q ? "لا توجد نتائج مطابقة في بيانات التجربة." : "ابدأ بكتابة اسم المنتج للبحث في المخزون."}</p>`;
}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function openModule(key){
  const info = moduleInfo[key];
  if(!info) return;
  $("dialogTitle").textContent = info[0];
  $("dialogText").textContent = info[1];
  $("moduleDialog").showModal();
}
document.querySelectorAll("[data-module]").forEach(el => el.addEventListener("click",()=>openModule(el.dataset.module)));
$("productSearch").addEventListener("input",e=>renderSearch(e.target.value));
$("dialogOk").addEventListener("click",()=>$("moduleDialog").close());
$("themeInfo").addEventListener("click",()=>{
  $("dialogTitle").textContent="عن FADHILI STORE";
  $("dialogText").textContent="نسخة تأسيسية من نظام إدارة المحل. لا توجد شاشة تسجيل دخول. بيانات هذه النسخة التجريبية محلية على هذا الجهاز فقط.";
  $("moduleDialog").showModal();
});
$("productCount").textContent = readProducts().length;
$("warehouseCount").textContent = localStorage.getItem("fs_warehouses") || "1";
$("salesToday").textContent = "0 د.ع";
$("debtsTotal").textContent = "0 د.ع";
renderSearch();

if ("serviceWorker" in navigator) {
  window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(err=>console.log("SW:",err)));
}
