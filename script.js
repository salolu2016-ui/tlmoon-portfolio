(()=>{
  const $=(sel,root=document)=>root.querySelector(sel);
  const $$=(sel,root=document)=>Array.from(root.querySelectorAll(sel));
  let language='es';
  const imageMap={
    hero:{es:'assets/hero-es.webp',en:'assets/hero-en.webp'},
    university:{es:'assets/modal-projects-es.webp',en:'assets/modal-projects-en.webp'},
    profile:{es:'assets/modal-profile-es.webp',en:'assets/modal-profile-en.webp'}
  };
  function setLanguage(next){
    language=next;
    document.documentElement.lang=next;
    $$('[data-es][data-en]').forEach(el=>{el.textContent=el.dataset[next]});
    $$('.language').forEach(btn=>{
      const active=btn.dataset.lang===next;
      btn.classList.toggle('active',active);
      btn.setAttribute('aria-pressed',String(active));
    });
    $('#heroImage').src=imageMap.hero[next];
    $('#universityImage').src=imageMap.university[next];
    $('#profileImage').src=imageMap.profile[next];
    const currentZoom=$('.zoom-toggle[data-target="universityImageWrap"] span');
    const profileZoom=$('.zoom-toggle[data-target="profileImageWrap"] span');
    if(currentZoom) currentZoom.textContent=next==='es'?'Ampliar':'Zoom in';
    if(profileZoom) profileZoom.textContent=next==='es'?'Ampliar':'Zoom in';
  }
  $$('.language').forEach(btn=>btn.addEventListener('click',()=>setLanguage(btn.dataset.lang)));

  const menuToggle=$('#menuToggle'), navLinks=$('#navLinks');
  menuToggle.addEventListener('click',()=>{
    const isOpen=navLinks.classList.toggle('show');
    menuToggle.setAttribute('aria-expanded',String(isOpen));
    menuToggle.setAttribute('aria-label',isOpen?(language==='es'?'Cerrar menú':'Close menu'):(language==='es'?'Abrir menú':'Open menu'));
  });
  $$('#navLinks a').forEach(link=>link.addEventListener('click',()=>{
    navLinks.classList.remove('show');menuToggle.setAttribute('aria-expanded','false');
  }));

  const modalIds={clients:'clientsModal',university:'universityModal',profile:'profileModal'};
  function openModal(id){
    const modal=document.getElementById(id);
    if(!modal)return;
    modal.classList.add('open');modal.setAttribute('aria-hidden','false');
    document.body.style.overflow='hidden';
    const close= $('.modal-close',modal); if(close) close.focus();
  }
  function closeModal(modal){
    if(!modal)return;
    modal.classList.remove('open');modal.setAttribute('aria-hidden','true');
    $$('.prototype-image-wrap.zoomed',modal).forEach(el=>el.classList.remove('zoomed'));
    $$('.prototype-scroll.zoomed',modal).forEach(el=>el.classList.remove('zoomed'));
    $$('.zoom-toggle',modal).forEach(btn=>{btn.setAttribute('aria-pressed','false');btn.innerHTML='＋ <span>'+(language==='es'?'Ampliar':'Zoom in')+'</span>'});
    if(!document.querySelector('.modal.open')) document.body.style.overflow='';
  }
  $$('[data-open]').forEach(btn=>btn.addEventListener('click',()=>openModal(modalIds[btn.dataset.open])));
  $$('.modal-close').forEach(btn=>btn.addEventListener('click',()=>closeModal(btn.closest('.modal'))));
  $$('.modal').forEach(modal=>modal.addEventListener('click',event=>{if(event.target===modal)closeModal(modal)}));
  document.addEventListener('keydown',event=>{
    if(event.key==='Escape') $$('.modal.open').forEach(closeModal);
  });

  $$('.zoom-toggle').forEach(btn=>btn.addEventListener('click',()=>{
    const wrap=document.getElementById(btn.dataset.target);
    const active=wrap.classList.toggle('zoomed');
    btn.setAttribute('aria-pressed',String(active));
    const label=language==='es'?(active?'Ajustar':'Ampliar'):(active?'Fit':'Zoom in');
    btn.innerHTML=(active?'－':'＋')+' <span>'+label+'</span>';
  }));

  const projectData={
    netroutes:{title:'NetRoutes',es:'Aplicación Android para organizar reuniones, administrar contactos profesionales y facilitar encuentros presenciales mediante Google Maps. Incluye autenticación, operaciones CRUD y recordatorios.',en:'Android app to organize meetings, manage professional contacts and facilitate in-person meetings through Google Maps. Includes authentication, CRUD operations and reminders.',tech:'Kotlin · Android Studio · Room · Google Maps API',url:'https://youtube.com/shorts/kzt0diyLycA?feature=share'},
    atidhire:{title:'AtidHires',es:'Aplicación móvil para administrar empleados y registrar nuevos colaboradores. Incorpora selección de fotografías, componentes reutilizables, controles de confianza y navegación.',en:'Mobile app to manage employees and register new team members. Includes photo selection, reusable components, trust controls and navigation.',tech:'React Native · Expo · TypeScript',url:'https://youtube.com/shorts/5tm2SHMd84c?feature=share'},
    studentiali:{title:'Studentiali',es:'Aplicación para registrar, consultar, editar y eliminar estudiantes. Incluye validaciones, navegación por pestañas y almacenamiento en Firebase Firestore.',en:'App to create, read, update and delete student records. Includes validation, tab navigation and Firebase Firestore storage.',tech:'React Native CLI · Firebase Firestore',url:'https://www.youtube.com/shorts/eahMLyWeUrs'},
    fullpie:{title:'FullPie',es:'Catálogo móvil de pies artesanales para consultar productos, ingredientes y precios; incluye carrito, formulario de compra, cálculo automático del subtotal y confirmación.',en:'Mobile catalog for artisan pies to browse products, ingredients and prices; includes a cart, checkout form, automatic subtotal calculation and confirmation.',tech:'React Native · Expo',url:'https://youtube.com/shorts/oaTvt2pWKu8?feature=share'},
    barco:{title:'Barco Velero Hotel',es:'Aplicación turística con información del hotel, servicios, ofertas y experiencias. Integra una galería interactiva y un flujo de solicitud de reservación con confirmación.',en:'Tourism app with hotel information, services, offers and experiences. Includes an interactive gallery and a reservation request flow with confirmation.',tech:'React Native CLI · TypeScript · React Navigation',url:'https://youtube.com/shorts/FGfBt2fP94M?feature=share'}
  };
  $$('[data-detail]').forEach(btn=>btn.addEventListener('click',()=>{
    const item=projectData[btn.dataset.detail];if(!item)return;
    $('#detailTitle').textContent=item.title;
    $('#detailDescription').textContent=item[language];
    $('#detailTech').textContent=item.tech;
    $('#detailDemo').href=item.url;
    openModal('detailModal');
  }));
  setLanguage('es');
})();