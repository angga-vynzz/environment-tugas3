/* ============================================
   SCRIPT.JS - ENVIRONS WEBSITE
   Mencakup semua interaksi UI dan fungsionalitas
   ============================================ */

(function() {
  'use strict';

  // -------------------------------------------
  // 1. HEADER SCROLL EFFECT (sticky + sembunyi topbar)
  // -------------------------------------------
  const header = document.getElementById('mainHeader');
  if (header) {
    window.addEventListener('scroll', function() {
      if (window.scrollY > 50) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    });
  }

  // -------------------------------------------
  // 2. CARD IMAGE ZOOM (Kontribusi Nyata Kami)
  // -------------------------------------------
  const cards = document.querySelectorAll('.card-container');
  cards.forEach(card => {
    const img = card.querySelector('.img-zoom');
    if (!img) return;
    
    card.addEventListener('mouseenter', () => {
      img.classList.add('zoomed');
    });
    card.addEventListener('mouseleave', () => {
      img.classList.remove('zoomed');
    });
  });

  // -------------------------------------------
  // 3. EVENT CAROUSEL CUSTOM NAVIGATION
  //    (Menggunakan tombol panah sendiri sendiri)
 )
  // --------------------------------- // ---------------------------------------------------
--
   const const eventCar eventCarousel =ousel = document.getElementById('event document.getElementById('eventCarouselCarousel');
 ');
  if ( if (eventCareventCarousel)ousel) {
    {
    const car constousel = carousel = new bootstrap new bootstrap.Car.Carousel(eventousel(eventCarouselCarousel);
);
    
    //    
    // Tombol Tombol prev/ prev/next customnext custom

       const const prevBtn prevBtn = document = document.querySelector.querySelector('[data-b('[data-bs-targets-target="#event="#eventCarouselCarousel""][data-b][data-bs-sls-slide="ide="prev"]prev"]');
   ');
    const nextBtn = const next document.querySelectorBtn = document.querySelector('[data('[data-bs-bs-target="#eventCar-target="#eventCarousel"ousel"][data][data-b-bss-slide-slide="next="next"]"]');
    
');
    
       if ( if (prevBtnprevBtn)) {
      prev {
      prevBtn.addEventListenerBtn.addEventListener('click('click', ()', () => car => carousel.prevousel.prev());
   ());
    }
    }
    if (next if (nextBtnBtn)) {
      next {
      nextBtn.addEventListenerBtn.addEventListener('click('click', ()', () => car => carousel.nextousel.next());
   ());
    }
  }
  }

  }

  // --------------------------------- // ---------------------------------------------------
  //--
  // 4 4. VOL. VOLUNTEUNTEER CARER CARDS (DS (klklikik untuk aktif untuk aktifkan overlaykan overlay)
 )
  // --------------------------------- // ---------------------------------------------------
  document--
  document.querySelectorAll.querySelectorAll('.vol('.volunteerunteer-card-card').').forEach(cforEach(card => {
   ard => {
    card.addEventListener card.addEventListener('click('click', function', function()() {
      // {
      // Hap Hapus classus class 'active 'active' dari' dari semua semua volunteer volunteer card card
      document
      document.querySelectorAll.querySelectorAll('.vol('.volunteerunteer-card').-card').forEach(cforEach(c => => {
        if {
        if (c (c !== this !== this) c) c.classList.remove.classList.remove('active('active');
     ');
      });
      });
      // T // Toggleoggle class class active active pada card yang diklik pada card yang diklik
      this
      this.classList.t.classList.toggle('oggle('activeactive');
   ');
    });
  });
  });

  // });

  // --------------------------------- ---------------------------------------------------
 --
  //  // 5.5. BACK TO BACK TO TOP BUT TOP BUTTONTON

  //  // ----------------------------------------- -------------------------------------------
 --
  const back const backToTopToTopBtn =Btn = document.querySelector document.querySelector('.back('.back-to-top-to-top');
 ');
  if ( if (backTobackToTopBtnTopBtn) {
    // Tamp) {
    // Tampilkan /ilkan / sembunyikan berdasarkan scroll
    window sembunyikan berdasarkan scroll
    window.addEventListener('.addEventListener('scroll',scroll', function() {
      function() {
      if ( if (window.scwindow.scrollYrollY >  > 300)300) {
        {
        backTo backToTopBtnTopBtn.style.visibility = 'visible.style.visibility = 'visible';
       ';
        backTo backToTopBtnTopBtn.style.op.style.opacity =acity = '1 '1';
     ';
      } else } else {
        {
        backTo backToTopBtnTopBtn.style..style.visibility =visibility = 'hidden 'hidden';
       ';
        backTo backToTopBtnTopBtn.style.op.style.opacity =acity = '0 '0';
     ';
      }
    }
    });
 });
    
    //    
    // Smooth scroll Smooth scroll ke atas ke atas saat dik saat dikliklik
    backToTop
    backToTopBtn.addEventListenerBtn.addEventListener('('clickclick', function', function(e) {
      e.preventDefault();
     (e) {
      e.preventDefault();
      window.sc window.scrollTorollTo({
       ({
        top: 0,
        behavior: 's top: 0,
        behavior: 'smoothmooth'
     '
      });
    });
    });
    
    // Set });
    
    // Set awal awal ( (terstersembunembunyi saatyi saat halaman halaman di di atas atas)
   )
    backTo backToTopBtnTopBtn.style..style.visibility =visibility = 'hidden';
    'hidden';
    backTo backToTopBtnTopBtn.style.op.style.opacity =acity = '0';
    '0';
    backToTopBtn backToTopBtn.style.trans.style.transition =ition = 'visibility 'visibility 0 0.3.3s,s, opacity 0. opacity 0.3s3s';
 ';
  }

  }

  // --------------------------------- // ---------------------------------------------------
  //--
  // 6 6. DON. DONATE MODATE MODAL FORMAL FORM HANDL HANDLINGING
  //
  //    (    (ValidasiValidasi + Sim + Simulasiulasi Submit Submit)
  // ---------------------------------)
  // ---------------------------------------------------
  const--
  const donateForm donateForm = document = document.querySelector('#.querySelector('#donatedonateModal form');
 Modal form');
  if ( if (donatedonateForm)Form) {
    {
    donateForm donateForm.addEventListener('submit', function(event.addEventListener('submit', function(event)) {
      event {
      event.preventDefault.preventDefault();
      
     ();
      
      // Amb // Ambil eleil elemen input
      const namemen input
      const nameInput =Input = document.getElementById document.getElementById('don('donorNameorName');
      const email');
      const emailInput =Input = document.getElementById document.getElementById('don('donorEmailorEmail');
     ');
      const amount const amountInput =Input = document.getElementById document.getElementById('don('donationAmountationAmount');
     ');
      const payment const paymentSelect =Select = document.getElementById document.getElementById('('paymentpaymentMethodMethod');
      const');
      const anonymousCheck anonymousCheck = document = document.getElementById('.getElementById('anonymousCheckanonymousCheck');
');
      
      //      
      // Ambil nilai Ambil nilai
     
      const donor const donorName =Name = nameInput nameInput.value.trim.value.trim();
     ();
      const donor const donorEmail =Email = emailInput emailInput.value.trim.value.trim();
     ();
      const const donationAmount = donationAmount = amountInput.value amountInput.value;
      const;
      const paymentMethod paymentMethod = = payment paymentSelect.valueSelect.value;
     ;
      const is const isAnonymous =Anonymous = anonymousCheck anonymousCheck.checked.checked;
;
      
      //      
      // Validasi Validasi

           if (! if (!donordonorName)Name) {
        {
        alert alert('('MohonMohon isi isi nama leng nama lengkap Anda.');
        nameInput.focus();
        returnkap Anda.');
        nameInput.focus();
        return;
     ;
      }
      
      }
      
      if (! if (!donordonorEmail ||Email || !/^\S !/^\S+@+@\S\S+\.+\.\S\S+$+$/.test(donorEmail/.test(donorEmail)))) {
        alert {
        alert('Moh('Mohon ison isi ali alamat emailamat email yang valid yang valid.');
       .');
        emailInput emailInput.focus.focus();
       ();
        return return;
     ;
      }
      
      }
      
      const const amount amountNumberNumber = parseInt = parseInt(donation(donationAmountAmount);
      if);
      if (! (!donationdonationAmount ||Amount || is isNaNNaN(amount(amountNumber)Number) || amount || amountNumberNumber < 100 < 10000)00) {
        {
        alert(' alert('MinimalMinimal donasi donasi Rp Rp 10 10.000.000.');
       .');
        amountInput amountInput.focus.focus();
       ();
        return return;
     ;
      }
      
      }
      
      // Format // Format nominal nominal ke ke mata mata uang uang
     
      const formatted const formattedAmount =Amount = new Int new Intl.l.NumberFormatNumberFormat('id('id-ID',-ID', {
        {
        style: style: 'currency 'currency',
       ',
        currency: currency: 'ID 'IDRR',
        minimum',
        minimumFractionDigitsFractionDigits: : 00
      }).
      }).format(format(amountNumberamountNumber);
);
      
      //      
      // Tentukan Tentukan nama tamp nama tampilanilan
      const
      const displayName displayName = = is isAnonymous ?Anonymous ? 'Don 'Donatur Anatur Anonim'onim' : donor : donorNameName;
      
;
      
           // T // Tampilkanampilkan not notifikasi suifikasi sukseskses
     
      alert(` alert(`TerimaTerima kasih kasih ${display ${displayName}Name}!\n!\n\nDon\nDonasi sebesar ${asi seformbesar ${formattedattedAmount}Amount} melalui ${ melalui ${paymentMethodpaymentMethod} sedang} sedang dipros diproses.\es.\nKami akannKami akan mengirim mengirimkan konkan konfirmfirmasi keasi ke ${don ${donorEmailorEmail}.}.`);
      
     `);
      
      // Tut // Tutup modalup modal
     
      const modal const modalElement =Element = document.getElementById document.getElementById('don('donateateModalModal');
     ');
      const modal const modalInstance =Instance = bootstrap.M bootstrap.Modal.getInstance(modalodal.getInstance(modalElementElement);
      if);
      if (modal (modalInstance)Instance) {
        {
        modalInstance modalInstance.hide();
      }
      
      //.hide();
      }
      
      // Reset form Reset form
     
      donateForm donateForm.reset.reset();
   ();
    });
  });
  }

  // }

  // --------------------------------- ---------------------------------------------------
 --
  //  // 7.7. SMO SMOOTH SCOTH SCROLLROLL UN UNTUKTUK NAVIG NAVIGASIASI INTER INTERNALNAL
  //
  //    (    (OpsionalOpsional, men, menambah kambah kenyamanenyamananan)
  //)
  // ----------------------------------------- -------------------------------------------
 --
  document.querySelector document.querySelectorAllAll('('aa[href^[href^="#"]:not="#"]:not([href([href="#"]="#"]):not):not([data([data-bs-bs-toggle])-toggle])').forEach').forEach((anchoranchor => => {
    anchor {
    anchor.addEventListener('.addEventListener('click',click', function(e function(e)) {
      const {
      const targetId = this targetId = this.getAttribute.getAttribute('href('href');
     ');
      const target const targetElement =Element = document.querySelector document.querySelector(targetId(targetId);
     );
      if ( if (targetElementtargetElement)) {
        e {
        e.preventDefault.preventDefault();
       ();
        target targetElement.scElement.scrollIntorollIntoViewView({
          behavior({
          behavior: ': 'smoothsmooth',
         ',
          block: block: 'start 'start'
       '
        });
      });
      }
    }
 });
     });
  });

}) });

})();
();