<script>
const pages=['home','about','cars','booking','contact','admin'];

function showPage(name){
  pages.forEach(p=>{
    document.getElementById('page-'+p).classList.remove('active');
  });
  document.getElementById('page-'+name).classList.add('active');
  pages.forEach(p=>{
    const el=document.getElementById('nav-'+p);
    const mel=document.getElementById('mnav-'+p);
    if(el)el.classList.toggle('active',p===name);
    if(mel)mel.classList.toggle('active',p===name);
  });
  window.scrollTo({top:0,behavior:'smooth'});
}

function toggleMobile(){
  const m=document.getElementById('mobileMenu');
  const h=document.getElementById('hamburger');
  m.classList.toggle('open');
  const spans=h.querySelectorAll('span');
  if(m.classList.contains('open')){
    spans[0].style.transform='rotate(45deg) translate(5px,5px)';
    spans[1].style.opacity='0';
    spans[2].style.transform='rotate(-45deg) translate(5px,-5px)';
  } else {
    spans.forEach(s=>{s.style.transform='';s.style.opacity='';});
  }
}

function closeMobile(){
  const m=document.getElementById('mobileMenu');
  const h=document.getElementById('hamburger');
  m.classList.remove('open');
  h.querySelectorAll('span').forEach(s=>{s.style.transform='';s.style.opacity='';});
}

function handleQuickSearch(e){
  e.preventDefault();
  const pickup=document.getElementById('qs-pickup').value;
  const ret=document.getElementById('qs-return').value;
  if(pickup && ret && new Date(ret)<=new Date(pickup)){
    alert('Return date must be after pickup date.');return;
  }
  showPage('cars');
}

function filterCars(cat,btn){
  document.querySelectorAll('.filter-btn').forEach(b=>b.classList.remove('active'));
  btn.classList.add('active');
  document.querySelectorAll('#carsGrid .car-card').forEach(card=>{
    if(cat==='all'||card.dataset.cat.includes(cat)){
      card.style.display='block';
    } else {
      card.style.display='none';
    }
  });
}

const carImages={
  'BMW 5 Series':'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=500&q=80',
  'Mercedes GLC 300':'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=500&q=80',
  'Tesla Model 3':'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=500&q=80',
  'Porsche 911 Carrera':'https://images.unsplash.com/photo-1553440569-bcc63803a83d?w=500&q=80',
  'Ford Explorer':'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=500&q=80',
  'Tesla Model Y':'https://images.unsplash.com/photo-1609521263047-f8f205293f24?w=500&q=80',
  'Toyota Camry':'https://images.unsplash.com/photo-1502877338535-766e1452684a?w=500&q=80',
  'Audi R8 V10':'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=500&q=80',
  'Range Rover Sport':'https://images.unsplash.com/photo-1606016159991-dfe4f2746ad5?w=500&q=80'
};

function bookCar(name,type,price){
  showPage('booking');
  setTimeout(()=>{
    const sel=document.getElementById('b-car');
    for(let i=0;i<sel.options.length;i++){
      if(sel.options[i].text.startsWith(name)){sel.selectedIndex=i;break;}
    }
    document.getElementById('summaryName').textContent=name;
    document.getElementById('summaryType').textContent=type;
    document.getElementById('summaryRate').textContent=price+'/day';
    const img=document.getElementById('summaryImg');
    if(carImages[name])img.src=carImages[name];
    updateSummary();
  },100);
}

function updateSummary(){
  const pickup=document.getElementById('b-pickup').value;
  const ret=document.getElementById('b-return').value;
  const rateEl=document.getElementById('summaryRate');
  const rate=parseInt((rateEl.textContent||'0').replace(/[^0-9]/g,''))||7099;
  if(pickup&&ret){
    const days=Math.max(1,Math.round((new Date(ret)-new Date(pickup))/(1000*60*60*24)));
    const subtotal=rate*days;
    const tax=Math.round(subtotal*0.18);
    const total=subtotal+tax;
    const fmt=n=>'₹'+n.toLocaleString('en-IN');
    document.getElementById('summaryDays').textContent=days+' day'+(days>1?'s':'');
    document.getElementById('summaryTax').textContent=fmt(tax)+' (GST 18%)';
    document.getElementById('summaryTotal').textContent=fmt(total);
  }
}

document.getElementById('b-pickup').addEventListener('change',updateSummary);
document.getElementById('b-return').addEventListener('change',updateSummary);

function formatCard(el){
  let v=el.value.replace(/\D/g,'').substring(0,16);
  el.value=v.replace(/(.{4})/g,'$1 ').trim();
}
function formatExpiry(el){
  let v=el.value.replace(/\D/g,'').substring(0,4);
  if(v.length>=2)v=v.substring(0,2)+'/'+v.substring(2);
  el.value=v;
}

function handleBooking(e){
  e.preventDefault();
  const pickup=document.getElementById('b-pickup').value;
  const ret=document.getElementById('b-return').value;
  if(pickup&&ret&&new Date(ret)<=new Date(pickup)){
    alert('Return date must be after pickup date.');return;
  }
  document.getElementById('modal-title').textContent='Booking Confirmed!';
  document.getElementById('modal-msg').textContent='Your reservation has been successfully submitted. A confirmation email will be sent to you shortly with all booking details.';
  document.getElementById('successModal').classList.add('show');
}

function handleContact(e){
  e.preventDefault();
  document.getElementById('modal-title').textContent='Message Sent!';
  document.getElementById('modal-msg').textContent='Thank you for reaching out! Our team will respond to your inquiry within 2 hours during business hours.';
  document.getElementById('successModal').classList.add('show');
  e.target.reset();
}

function closeModal(){
  document.getElementById('successModal').classList.remove('show');
}

document.getElementById('successModal').addEventListener('click',function(e){
  if(e.target===this)closeModal();
});

const today=new Date().toISOString().split('T')[0];
document.getElementById('qs-pickup').min=today;
document.getElementById('qs-return').min=today;
document.getElementById('b-pickup').min=today;
document.getElementById('b-return').min=today;

document.getElementById('qs-pickup').addEventListener('change',function(){
  document.getElementById('qs-return').min=this.value;
});
document.getElementById('b-pickup').addEventListener('change',function(){
  document.getElementById('b-return').min=this.value;
});

/* ============================================================
   ADMIN PANEL - LocalStorage CRUD
   ============================================================ */

const DEFAULT_CARS = [
  {id:'c1',name:'BMW 5 Series',type:'Luxury Sedan',cat:'sedan luxury',seats:'5 Seats',trans:'Auto',power:'280 hp',price:7099,badge:'Most Popular',img:'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=600&q=80'},
  {id:'c2',name:'Mercedes GLC 300',type:'Luxury SUV',cat:'suv luxury',seats:'5 Seats',trans:'Auto',power:'255 hp',price:9199,badge:'New',img:'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=600&q=80'},
  {id:'c3',name:'Tesla Model 3',type:'Electric Sedan',cat:'electric sedan',seats:'5 Seats',trans:'Auto',power:'358 hp',price:7999,badge:'Electric',img:'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=600&q=80'},
  {id:'c4',name:'Porsche 911 Carrera',type:'Sports Car',cat:'sports luxury',seats:'2 Seats',trans:'Auto',power:'450 hp',price:20999,badge:'Exotic',img:'https://images.unsplash.com/photo-1553440569-bcc63803a83d?w=600&q=80'},
  {id:'c5',name:'Ford Explorer',type:'Family SUV',cat:'suv',seats:'7 Seats',trans:'Automatic',power:'300 hp',price:6299,badge:'Family',img:'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=600&q=80'},
  {id:'c6',name:'Tesla Model Y',type:'Electric SUV',cat:'electric suv',seats:'5 Seats',trans:'Automatic',power:'384 hp',price:8799,badge:'Electric',img:'https://images.unsplash.com/photo-1609521263047-f8f205293f24?w=600&q=80'},
  {id:'c7',name:'Toyota Camry',type:'Comfortable Sedan',cat:'sedan',seats:'5 Seats',trans:'Automatic',power:'203 hp',price:4599,badge:'Economy',img:'https://images.unsplash.com/photo-1502877338535-766e1452684a?w=600&q=80'},
  {id:'c8',name:'Audi R8 V10',type:'Supercar',cat:'luxury sports',seats:'2 Seats',trans:'S-tronic',power:'562 hp',price:32999,badge:'Exotic',img:'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=600&q=80'},
  {id:'c9',name:'Range Rover Sport',type:'Luxury SUV',cat:'suv luxury',seats:'5 Seats',trans:'Automatic',power:'395 hp',price:15499,badge:'Premium',img:'https://images.unsplash.com/photo-1606016159991-dfe4f2746ad5?w=600&q=80'}
];

function getCars(){
  try{
    const saved=localStorage.getItem('drivewise_cars');
    return saved?JSON.parse(saved):DEFAULT_CARS;
  }catch(e){return DEFAULT_CARS;}
}

function saveCarsToStorage(cars){
  localStorage.setItem('drivewise_cars',JSON.stringify(cars));
}

function genId(){
  return 'c'+Date.now()+'_'+Math.random().toString(36).substr(2,5);
}

function showToast(msg,isError=false){
  const t=document.getElementById('toast');
  t.textContent=msg;
  t.className='toast'+(isError?' error':'');
  setTimeout(()=>t.classList.add('show'),10);
  setTimeout(()=>t.classList.remove('show'),3000);
}

/* ---------- RENDER ADMIN TABLE ---------- */
function renderAdminTable(){
  const cars=getCars();
  const tbody=document.getElementById('adminTableBody');
  document.getElementById('carCount').textContent=cars.length+' cars in fleet';

  // stats
  const cats=[...new Set(cars.flatMap(c=>c.cat.split(' ')))].filter(Boolean);
  const avgPrice=Math.round(cars.reduce((a,c)=>a+c.price,0)/cars.length);
  document.getElementById('adminStats').innerHTML=`
    <div class="admin-stat-card"><div class="num">${cars.length}</div><div class="lbl">Total Cars</div></div>
    <div class="admin-stat-card"><div class="num">${cats.length}</div><div class="lbl">Categories</div></div>
    <div class="admin-stat-card"><div class="num">₹${avgPrice.toLocaleString('en-IN')}</div><div class="lbl">Avg Price/Day</div></div>
    <div class="admin-stat-card"><div class="num">${cars.filter(c=>c.cat.includes('electric')).length}</div><div class="lbl">Electric Cars</div></div>
  `;

  tbody.innerHTML=cars.map(car=>`
    <tr>
      <td>
        <div style="display:flex;align-items:center;gap:10px">
          <img src="${car.img}" alt="${car.name}" style="width:50px;height:34px;object-fit:cover;border-radius:6px;border:1px solid rgba(255,255,255,0.08)">
          <span style="font-weight:600">${car.name}</span>
        </div>
      </td>
      <td style="color:rgba(255,255,255,0.6)">${car.type}</td>
      <td><span class="badge-cat">${car.cat}</span></td>
      <td>${car.seats}</td>
      <td>${car.power}</td>
      <td style="color:var(--accent);font-weight:700">₹${car.price.toLocaleString('en-IN')}</td>
      <td style="color:rgba(255,255,255,0.5)">${car.badge||'—'}</td>
      <td>
        <div class="tbl-actions">
          <button class="btn-edit" onclick="openEditModal('${car.id}')">✏ Edit</button>
          <button class="btn-del" onclick="openConfirmDelete('${car.id}')">🗑 Delete</button>
        </div>
      </td>
    </tr>
  `).join('');

  // also refresh cars page and booking dropdown
  renderCarsPage();
  refreshBookingDropdown();
}

/* ---------- RENDER CARS PAGE DYNAMICALLY ---------- */
function renderCarsPage(){
  const cars=getCars();
  const grid=document.getElementById('carsGrid');
  if(!grid)return;

  const specSVGs={
    person:'<svg viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z"/></svg>',
    fuel:'<svg viewBox="0 0 24 24"><path d="M17 8C8 10 5.9 16.17 3.82 21l1.89.66L7 19c.5 1 1 2 2 3h2c-1-1-1.75-2.12-2.27-3.25C11.31 17.92 17 16 17 8z"/></svg>',
    clock:'<svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 1 0 0 20A10 10 0 0 0 12 2zm0 18a8 8 0 1 1 0-16 8 8 0 0 1 0 16zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67V7z"/></svg>'
  };

  grid.innerHTML=cars.map(car=>`
    <div class="car-card" data-cat="${car.cat}">
      <div class="car-img">
        <img src="${car.img}" alt="${car.name}" onerror="this.src='https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?w=600&q=80'">
        ${car.badge?<span class="car-badge${car.badge==='Most Popular'||car.badge==='Exotic'?' popular':''}">${car.badge}</span>:''}
      </div>
      <div class="car-body">
        <div class="car-name">${car.name}</div>
        <div class="car-type">${car.type}</div>
        <div class="car-specs">
          <div class="spec">${specSVGs.person}${car.seats}</div>
          <div class="spec">${specSVGs.fuel}${car.trans}</div>
          <div class="spec">${specSVGs.clock}${car.power}</div>
        </div>
        <div class="car-footer">
          <div class="car-price"><div class="amount">₹${car.price.toLocaleString('en-IN')}</div><div class="per">per day</div></div>
          <button class="book-btn" onclick="bookCar('${car.name}','${car.type}','₹${car.price.toLocaleString('en-IN')}')">Book Now</button>
        </div>
      </div>
    </div>
  `).join('');
}

function refreshBookingDropdown(){
  const cars=getCars();
  const sel=document.getElementById('b-car');
  if(!sel)return;
  const prev=sel.value;
  sel.innerHTML=<option value="">Select a vehicle...</option>+
    cars.map(c=><option value="${c.id}">${c.name} — ₹${c.price.toLocaleString('en-IN')}/day</option>).join('');
  sel.value=prev;
}

/* ---------- ADD MODAL ---------- */
let editingId=null;

function openAddModal(){
  editingId=null;
  document.getElementById('carModalTitle').textContent='ADD NEW CAR';
  ['name','type','cat','seats','power','price','badge','img'].forEach(f=>{
    document.getElementById('m-'+f).value='';
  });
  document.getElementById('m-trans').value='Auto';
  document.getElementById('carModal').classList.add('show');
}

function openEditModal(id){
  const cars=getCars();
  const car=cars.find(c=>c.id===id);
  if(!car)return;
  editingId=id;
  document.getElementById('carModalTitle').textContent='EDIT CAR';
  document.getElementById('m-name').value=car.name;
  document.getElementById('m-type').value=car.type;
  document.getElementById('m-cat').value=car.cat;
  document.getElementById('m-seats').value=car.seats;
  document.getElementById('m-trans').value=car.trans;
  document.getElementById('m-power').value=car.power;
  document.getElementById('m-price').value=car.price;
  document.getElementById('m-badge').value=car.badge||'';
  document.getElementById('m-img').value=car.img||'';
  document.getElementById('carModal').classList.add('show');
}

function closeCarModal(){
  document.getElementById('carModal').classList.remove('show');
  editingId=null;
}

function saveCar(){
  const name=document.getElementById('m-name').value.trim();
  const price=parseInt(document.getElementById('m-price').value)||0;
  if(!name){showToast('Car name required!',true);return;}
  if(!price){showToast('Price required!',true);return;}

  const cars=getCars();
  const carData={
    id:editingId||genId(),
    name,
    type:document.getElementById('m-type').value.trim()||'Car',
    cat:document.getElementById('m-cat').value.trim().toLowerCase()||'sedan',
    seats:document.getElementById('m-seats').value.trim()||'5 Seats',
    trans:document.getElementById('m-trans').value,
    power:document.getElementById('m-power').value.trim()||'N/A',
    price,
    badge:document.getElementById('m-badge').value.trim(),
    img:document.getElementById('m-img').value.trim()||'https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?w=600&q=80'
  };

  if(editingId){
    const idx=cars.findIndex(c=>c.id===editingId);
    if(idx>-1)cars[idx]=carData;
    showToast('✅ Car updated successfully!');
  } else {
    cars.push(carData);
    showToast('✅ Car added to fleet!');
  }

  saveCarsToStorage(cars);
  closeCarModal();
  renderAdminTable();
}

/* ---------- DELETE ---------- */
let deleteTargetId=null;

function openConfirmDelete(id){
  const cars=getCars();
  const car=cars.find(c=>c.id===id);
  deleteTargetId=id;
  document.getElementById('confirmMsg').textContent=
    Are you sure you want to remove "${car?car.name:'this car'}" from the fleet? This action cannot be undone.;
  document.getElementById('confirmModal').classList.add('show');
}

function closeConfirm(){
  document.getElementById('confirmModal').classList.remove('show');
  deleteTargetId=null;
}

function confirmDelete(){
  if(!deleteTargetId)return;
  const cars=getCars().filter(c=>c.id!==deleteTargetId);
  saveCarsToStorage(cars);
  closeConfirm();
  renderAdminTable();
  showToast('🗑 Car removed from fleet.');
}

// Close modals on overlay click
document.getElementById('carModal').addEventListener('click',function(e){if(e.target===this)closeCarModal();});
document.getElementById('confirmModal').addEventListener('click',function(e){if(e.target===this)closeConfirm();});

// Init on load
window.addEventListener('DOMContentLoaded',function(){
  // Init localStorage with defaults if empty
  i(!localStorage.getItem('drivewise_cars'))
    saveCarsToStorage(DEFAULT_CARS)
  }
  renderAdminTable();
});
</script>