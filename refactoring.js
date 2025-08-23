
const big=[];
const baru ={
    color:'abuAbu',
    title:'',
    body:''
}

let noUrut=null;



const tambah= document.getElementsByClassName('tambah')[0];
const back = document.getElementsByClassName('tombol')[0];
const judul= document.getElementsByClassName('judul')[0];
const isi = document.getElementsByTagName('textarea')[0];
const colors= document.getElementsByClassName('warna')[0];
const main=document.getElementsByClassName('main')[0]
const container=document.getElementsByClassName('container')[0]
// const color=Array.from(colors);

// for (let index = 0; index < array.length; index++) {
//     const element = array[index];
    
// }

const nomor=function (induk,pilihan) {
    const anak2= Array.from(induk.children);
    const index= anak2.indexOf(pilihan)
    // console.log(index);

    if(index !== undefined && index >= 0){
console.log(index)
        return index;
    }

}

const updateBaru=function(objek){
    baru.title=objek.title;
    baru.body=objek.body;
    baru.color=objek.color
}

const mainClass=function (warna1) {
    
if (warna1=='abuAbu') {
main.classList='main warnaAbu'
}
if (warna1=='violet') {
main.classList='main warnaViolet'
}
if (warna1=='oren') {
main.classList='main warnaOren'
}
if (warna1=='biru') {
main.classList='main warnaBiru'
}

}

const warna=function (number) {
   
    if (number==0) {
    // console.log('abuAbu')
    return 'abuAbu'
   }
   if (number==1) {
    // console.log('violet')
    return 'violet'
   }
   if (number==2) {
    // console.log('oren')
    return 'oren'
   }
   if (number==3) {
    // console.log('biru')
    return 'biru'
   }
}

function isiYangDitampilkan(ini) {
  if (ini.length > 60) {
    return ini.slice(0,30)+'...';
  }else return ini;
}


function tampilkan() {
  
 return container.innerHTML += `<div class="note ${baru.color} modelKotak ">
            <div class="plat"></div>
            <p class="judul">${baru.title}</p>
            <div class="isi"><span>${isiYangDitampilkan(baru.body)}</span></div>
            <div class="hapus nonAktif modelKotak">
    <button>Hapus</button>
    <button>Batal</button>
  </div>
        
        </div>
        `
}

const tutup=function (params) {
    note=Array.from(container.children)
    for (const element of note) {
            element.children[3].classList='hapus nonAktif modelKotak';
    }
}

const bawaan ={
    reset:function () {
    baru.color='abuAbu';
    baru.body='';
    baru.title='';
    noUrut=null;  
    judul.value='';
    isi.value='';
    },
    tampil:function () {
    this.reset()
    main.classList='main warnaAbu';
    },
    mati:function (params) {
        
        main.classList='main nonAktif'
    }

}



colors.addEventListener('click',(e)=>{
   const number =nomor(colors,e.target);
console.log(number);
if (number !== undefined) {
   console.log('masauk')
    baru.color=warna(number);
    mainClass(warna(number));
    
}
    

   })

tambah.addEventListener('click',()=>{
    // console.log('ok')
    bawaan.tampil()
    tutup()
})

back.addEventListener('click',()=>{
//    setor data ke aray big dengan data json dari 'baru'
   baru.title=judul.value;
   baru.body=isi.value;

   if(noUrut == null){
        if (baru.title || baru.body != '') {
            // console.log(baru);
            big.push(JSON.stringify(baru));
            // console.log(big);
            tampilkan();
            // console.log('yang ini')
        }
    }

if (noUrut != null) {
   const ubah =container.children[noUrut];
    // console.log(ubah,'ubah');
    ubah.classList=`note ${baru.color} modelKotak`;
    ubah.children[1].innerHTML=baru.title;
    ubah.children[2].innerHTML=isiYangDitampilkan(baru.body);
    // console.log(baru);
    // console.log(ubah.children);
    big.splice(noUrut,1,JSON.stringify(baru))
}

    bawaan.mati();
    // console.log(baru);
})

container.addEventListener('click',(e)=>{
    // console.log(e);
    const note = e.target.offsetParent;
    noUrut= nomor(container,note);
    
    if (e.target.classList.contains('plat') ) {
        
    //    console.log(noUrut);
       data = JSON.parse(big[noUrut])
        // console.log(data,'ini data');
         mainClass(data.color)
        updateBaru(data);
        judul.value=baru.title;
        isi.value=baru.body;
        // console.log(baru)
         
    }
    // console.log(note);

if ( e.srcElement.innerHTML=='Hapus' ) {
//    console.log( e.target.offsetParent.offsetParent)
   
   noUrut=  nomor(container,e.target.offsetParent.offsetParent);
//    console.log(noUrut)
//    console.log( e.target.offsetParent)
big.splice(noUrut,1);
e.target.offsetParent.offsetParent.remove();
tutup()
}
if ( e.srcElement.innerHTML=='Batal') {
//    console.log( e.target.offsetParent)
//    console.log( e.target.offsetParent)
// big.splice(noUrut,1);
// e.target.offsetParent.offsetParent.remove();
noUrut=null;
tutup()
}
})


  let targetHapus;
container.addEventListener('touchstart',(e)=>{
// console.log()
    
     const note = e.target.offsetParent;
    noUrut= nomor(container,note);
    
    if (e.target.classList.contains('plat')) {
    targetHapus=Math.round(e.targetTouches[0].clientX)
    // console.log(targetHapus);
    }      
})



container.addEventListener('touchmove',(e) => {
// console.log(Math.round(e.touches[0].clientX))
  
tutup()

const saatIni=Math.round(e.touches[0].clientX);
     
if (e.target.classList.contains('plat')) {
    if (targetHapus<saatIni) {
    // console.log(container.children[noUrut].children[3])
    container.children[noUrut].children[3].classList='hapus modelKotak'
}

}
})
