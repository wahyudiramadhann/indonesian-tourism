const products = {
  destination: [
    {name:"Bali",price:50000},{name:"Raja Ampat",price:500000},
    {name:"Gunung Bromo",price:100000},{name:"Candi Borobudur",price:50000},
    {name:"Labuan Bajo",price:150000},{name:"Nusa Penida",price:75000}
  ],
  hotel: [
    {name:"AYANA Resort Bali",price:3000000},
    {name:"Hotel Indonesia Kempinski",price:2500000},
    {name:"Plataran Heritage Borobudur",price:1500000},
    {name:"The Apurva Kempinski Bali",price:4000000}
  ]
};
const $ = id => document.getElementById(id);
const jenis=$("jenis"), item=$("item"), tanggal=$("tanggal"), checkout=$("checkout"), jumlah=$("jumlah");
const rupiah = n => new Intl.NumberFormat("id-ID",{style:"currency",currency:"IDR",maximumFractionDigits:0}).format(n);

function getNights(){
  if(jenis.value!=="hotel"||!tanggal.value||!checkout.value)return 0;
  const start=new Date(tanggal.value+"T00:00:00"),end=new Date(checkout.value+"T00:00:00");
  return Math.round((end-start)/86400000);
}
function loadProducts(){
  const type=jenis.value;
  item.innerHTML='<option value="">Pilih tujuan</option>';
  (products[type]||[]).forEach((p,i)=>{const o=document.createElement("option");o.value=i;o.textContent=p.name;item.appendChild(o);});
  const hotel=type==="hotel";
  $("checkoutGroup").style.display=hotel?"block":"none";
  checkout.required=hotel;
  $("tanggalLabel").textContent=hotel?"Tanggal Check-in":"Tanggal Kunjungan";
  $("jumlahLabel").textContent=hotel?"Jumlah Kamar":"Jumlah Pengunjung";
  calculateTotal();
}
function calculateTotal(){
  const list=products[jenis.value], product=list?.[Number(item.value)];
  const qty=Math.max(1,Number(jumlah.value)||1);
  if(!product){$("hargaSatuan").textContent=rupiah(0);$("totalHarga").textContent=rupiah(0);$("jumlahTampil").textContent=qty;return 0;}
  const nights=jenis.value==="hotel"?getNights():1;
  const multiplier=jenis.value==="hotel"?nights:1;
  const total=product.price*qty*multiplier;
  $("hargaSatuan").textContent=rupiah(product.price);
  $("jumlahTampil").textContent=jenis.value==="hotel"?`${qty} kamar × ${nights} malam`:qty;
  $("totalHarga").textContent=rupiah(total);
  return total;
}
jenis.addEventListener("change",loadProducts);
[item,jumlah,tanggal,checkout].forEach(el=>el.addEventListener("change",calculateTotal));
jumlah.addEventListener("input",calculateTotal);

const params=new URLSearchParams(location.search);
const initialType=params.get("type"),initialItem=params.get("item");
if(products[initialType]){
  jenis.value=initialType;loadProducts();
  const index=products[initialType].findIndex(p=>p.name===initialItem);
  if(index>=0)item.value=String(index);
  calculateTotal();
}
const now=new Date(),today=new Date(now.getTime()-now.getTimezoneOffset()*60000).toISOString().split("T")[0];
tanggal.min=today;checkout.min=today;
tanggal.addEventListener("change",()=>{checkout.min=tanggal.value||today;if(checkout.value&&checkout.value<=tanggal.value)checkout.value="";calculateTotal();});

$("bookingForm").addEventListener("submit",event=>{
  event.preventDefault();
  const product=products[jenis.value]?.[Number(item.value)];
  if(!product){alert("Silakan pilih produk terlebih dahulu.");return;}
  const nights=getNights();
  if(jenis.value==="hotel"&&nights<1){alert("Tanggal check-out harus setelah tanggal check-in.");return;}
  const total=calculateTotal();
  if(!Number.isFinite(total)||total<=0){alert("Periksa jumlah dan tanggal pemesanan.");return;}
  const transaction={
    id:"TRX-"+Date.now(),nama:$("nama").value.trim(),email:$("email").value.trim(),
    telepon:$("telepon").value.trim(),jenis:jenis.value,produk:product.name,
    tanggal:tanggal.value,checkout:jenis.value==="hotel"?checkout.value:null,
    jumlah:Number(jumlah.value),malam:jenis.value==="hotel"?nights:0,
    harga:product.price,total,status:"Menunggu Konfirmasi",dibuat:new Date().toISOString()
  };
  const transactions=JSON.parse(localStorage.getItem("transactions")||"[]");
  transactions.push(transaction);
  localStorage.setItem("transactions",JSON.stringify(transactions));
  const message=$("bookingMessage");message.replaceChildren();
  const alertBox=document.createElement("div");alertBox.className="alert alert-success";
  const heading=document.createElement("h5");heading.textContent="Booking Berhasil!";
  const detail=document.createElement("p");detail.textContent=`Nomor transaksi: ${transaction.id} | Total: ${rupiah(total)}`;
  const link=document.createElement("a");link.href="transaksi.html";link.className="btn btn-success";link.textContent="Lihat Transaksi";
  alertBox.append(heading,detail,link);message.append(alertBox);
  $("bookingForm").reset();jenis.value="";item.innerHTML='<option value="">Pilih tujuan</option>';
  $("checkoutGroup").style.display="none";checkout.required=false;calculateTotal();
});
