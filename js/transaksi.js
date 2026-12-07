const transactionList=document.getElementById("transactionList");
const formatRupiah=value=>new Intl.NumberFormat("id-ID",{style:"currency",currency:"IDR",maximumFractionDigits:0}).format(value);
function loadTransactions(){
  const transactions=JSON.parse(localStorage.getItem("transactions")||"[]");
  transactionList.replaceChildren();
  if(!transactions.length){
    const empty=document.createElement("div");empty.className="card border-0 shadow-sm p-5 text-center";
    const title=document.createElement("h5");title.textContent="Belum Ada Transaksi";
    const desc=document.createElement("p");desc.className="text-secondary";desc.textContent="Anda belum melakukan pemesanan perjalanan.";
    const link=document.createElement("a");link.href="booking.html";link.className="btn btn-warning mt-2";link.textContent="Mulai Booking";
    empty.append(title,desc,link);transactionList.append(empty);return;
  }
  transactions.slice().reverse().forEach(t=>{
    const card=document.createElement("div");card.className="card border-0 shadow-sm mb-4";
    const body=document.createElement("div");body.className="card-body p-4";
    const header=document.createElement("div");header.className="d-flex justify-content-between flex-wrap gap-2 mb-3";
    const id=document.createElement("h6");id.className="fw-bold";id.textContent=t.id;
    const status=document.createElement("span");status.className="badge bg-warning text-dark";status.textContent=t.status;
    header.append(id,status);body.append(header);
    const details=[["Nama",t.nama],["Email",t.email],["Telepon",t.telepon],["Jenis",t.jenis==="hotel"?"Hotel":"Wisata"],["Pilihan",t.produk],["Tanggal",t.tanggal],["Jumlah",t.jumlah],["Harga Satuan",formatRupiah(t.harga)]];
    if(t.jenis==="hotel")details.push(["Check-out",t.checkout],["Lama Menginap",`${t.malam} malam`]);
    details.forEach(([label,value])=>{
      const row=document.createElement("div");row.className="d-flex justify-content-between flex-wrap gap-2 border-bottom py-2";
      const left=document.createElement("span");left.className="text-secondary";left.textContent=label;
      const right=document.createElement("strong");right.textContent=value??"-";row.append(left,right);body.append(row);
    });
    const total=document.createElement("div");total.className="d-flex justify-content-between mt-4 fs-5";
    const totalLabel=document.createElement("strong");totalLabel.textContent="Total Pembayaran";
    const totalValue=document.createElement("strong");totalValue.className="text-success";totalValue.textContent=formatRupiah(t.total);
    total.append(totalLabel,totalValue);
    const button=document.createElement("button");button.className="btn btn-outline-danger btn-sm mt-3";button.textContent="Hapus Transaksi";
    button.addEventListener("click",()=>deleteTransaction(t.id));
    body.append(total,button);card.append(body);transactionList.append(card);
  });
}
function deleteTransaction(id){
  if(!confirm("Apakah Anda yakin ingin menghapus transaksi ini?"))return;
  const transactions=JSON.parse(localStorage.getItem("transactions")||"[]").filter(t=>t.id!==id);
  localStorage.setItem("transactions",JSON.stringify(transactions));loadTransactions();
}
loadTransactions();
