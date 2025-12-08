// Core client-side logic: render listings, handle search and details
(function(){
  function qs(name, url){
    if(!url) url = location.search;
    name = name.replace(/[\[\]]/g, '\\$&');
    var regex = new RegExp('[?&]'+name+'(=([^&#]*)|&|#|$)');
    var results = regex.exec(url);
    if(!results) return null;
    if(!results[2]) return '';
    return decodeURIComponent(results[2].replace(/\+/g,' '));
  }

  function formatPrice(p){return '\u20A6 ' + p.toLocaleString()}

  function createCard(listing){
    var a = document.createElement('a');
    a.className = 'card';
    a.href = 'details.html?id=' + listing.id;

    var img = document.createElement('img');
    img.src = listing.images && listing.images[0] ? listing.images[0] : '';
    img.alt = listing.title;
    a.appendChild(img);

    var body = document.createElement('div');
    body.className = 'card-body';
    var h = document.createElement('h4'); h.textContent = listing.title; body.appendChild(h);
    var p = document.createElement('p'); p.className = 'price'; p.textContent = formatPrice(listing.price); body.appendChild(p);
    var m = document.createElement('div'); m.className = 'meta'; m.textContent = listing.location; body.appendChild(m);
    var s = document.createElement('p'); s.textContent = listing.shortDescription; body.appendChild(s);

    a.appendChild(body);
    return a;
  }

  function renderListings(container, filter){
    container.innerHTML = '';
    var out = window.listings.filter(function(l){
      if(filter && filter.type && filter.type !== 'all' && l.type !== filter.type) return false;
      if(filter && filter.location){
        if(!l.location.toLowerCase().includes(filter.location.toLowerCase())) return false;
      }
      if(filter && filter.minPrice){ if(l.price < Number(filter.minPrice)) return false }
      if(filter && filter.maxPrice){ if(l.price > Number(filter.maxPrice)) return false }
      return true;
    });

    if(out.length === 0){ container.innerHTML = '<p class="note">No results found.</p>'; return }

    out.forEach(function(l){ container.appendChild(createCard(l)) });
  }

  function renderFeatured(){
    var el = document.getElementById('featuredList');
    if(!el) return;
    // pick first 4 items
    var items = window.listings.slice(0,4);
    items.forEach(function(l){ el.appendChild(createCard(l)) });
  }

  function renderDetails(){
    var id = qs('id'); if(!id) return;
    var listing = window.listings.find(function(l){ return l.id === id });
    var container = document.getElementById('details');
    if(!listing || !container){ container && (container.innerHTML = '<p>Listing not found.</p>'); return }

    var title = document.createElement('h2'); title.textContent = listing.title; container.appendChild(title);

    var gallery = document.createElement('div'); gallery.className = 'gallery';
    var imgWrap = document.createElement('div');
    var mainImg = document.createElement('img'); mainImg.src = listing.images && listing.images[0] || ''; mainImg.style.width='100%'; imgWrap.appendChild(mainImg);
    gallery.appendChild(imgWrap);

    var info = document.createElement('div');
    var price = document.createElement('div'); price.className='price'; price.textContent = formatPrice(listing.price); info.appendChild(price);
    var loc = document.createElement('div'); loc.className='meta'; loc.textContent = listing.location; info.appendChild(loc);
    var desc = document.createElement('p'); desc.textContent = listing.fullDescription; info.appendChild(desc);

    if(listing.roommateDetails){
      var r = document.createElement('p'); r.innerHTML = '<strong>Roommate details:</strong> ' + listing.roommateDetails; info.appendChild(r);
    }

    var label = document.createElement('h4'); label.textContent = 'Amenities'; info.appendChild(label);
    var am = document.createElement('div'); am.className = 'amenities';
    (listing.amenities || []).forEach(function(a){ var s = document.createElement('span'); s.textContent = a; am.appendChild(s) });
    info.appendChild(am);

    gallery.appendChild(info);
    container.appendChild(gallery);
  }

  function handleSearchOnIndex(){
    var f = document.getElementById('searchForm'); if(!f) return;
    f.addEventListener('submit', function(e){
      e.preventDefault();
      var loc = document.getElementById('qLocation').value || '';
      var min = document.getElementById('minPrice').value || '';
      var max = document.getElementById('maxPrice').value || '';
      var type = document.getElementById('propertyType').value || 'all';
      // navigate to listing page with filters
      var target = 'rentals.html';
      if(type === 'room') target = 'rooms.html';
      var q = '?';
      if(loc) q += 'location=' + encodeURIComponent(loc) + '&';
      if(min) q += 'minPrice=' + encodeURIComponent(min) + '&';
      if(max) q += 'maxPrice=' + encodeURIComponent(max) + '&';
      if(type && type !== 'all') q += 'type=' + encodeURIComponent(type) + '&';
      // trim trailing & or ?
      q = q.replace(/[&?]+$/,'');
      location.href = target + q;
    });
  }

  function applyQueryFilters(){
    var loc = qs('location');
    var min = qs('minPrice');
    var max = qs('maxPrice');
    var type = qs('type');
    var container = document.getElementById('listings');
    if(!container) return;
    var pageType = document.body.getAttribute('data-type') || type || 'rental';
    var filter = { location: loc, minPrice: min, maxPrice: max, type: pageType };
    renderListings(container, filter);
  }

  function handlePostListingForm(){
    var form = document.getElementById('postListingForm'); if(!form) return;
    var fileInput = document.getElementById('imageFiles');
    var previewEl = document.getElementById('imagePreview');

    function clearPreviews(){ if(previewEl) previewEl.innerHTML = ''; }
    function addPreview(imgSrc, name){
      if(!previewEl) return;
      var d = document.createElement('div');
      var im = document.createElement('img'); im.src = imgSrc; im.alt = name || 'preview';
      d.appendChild(im);
      previewEl.appendChild(d);
    }

    // Resize image using canvas and return data URL
    function resizeImage(file, maxWidth, maxHeight, quality){
      return new Promise(function(resolve, reject){
        var reader = new FileReader();
        reader.onload = function(ev){
          var img = new Image();
          img.onload = function(){
            var w = img.width, h = img.height;
            var ratio = Math.min(maxWidth / w, maxHeight / h, 1);
            var tw = Math.round(w * ratio), th = Math.round(h * ratio);
            var canvas = document.createElement('canvas');
            canvas.width = tw; canvas.height = th;
            var ctx = canvas.getContext('2d');
            ctx.drawImage(img, 0, 0, tw, th);
            try{
              var dataUrl = canvas.toDataURL('image/jpeg', quality || 0.8);
              resolve({ data: dataUrl, size: Math.round((dataUrl.length - 'data:image/jpeg;base64,'.length) * 3/4) });
            }catch(e){
              // fallback to original
              resolve({ data: ev.target.result, size: file.size });
            }
          };
          img.onerror = function(){ reject(new Error('Image load error')); };
          img.src = ev.target.result;
        };
        reader.onerror = function(){ reject(new Error('File read error')); };
        reader.readAsDataURL(file);
      });
    }

    // Show previews when files selected
    if(fileInput && previewEl){
      fileInput.addEventListener('change', function(){
        clearPreviews();
        var files = fileInput.files ? Array.from(fileInput.files) : [];
        files.slice(0,6).forEach(function(f){
          var url = URL.createObjectURL(f);
          var d = document.createElement('div');
          var im = document.createElement('img'); 
          im.src = url; 
          im.alt = f.name;
          im.style.width = '96px';
          im.style.height = '72px';
          im.style.objectFit = 'cover';
          im.style.borderRadius = '6px';
          im.style.border = '1px solid #e6e9ef';
          d.appendChild(im);
          previewEl.appendChild(d);
          // Keep the object URL alive - don't revoke it
        });
      });
    }
    form.addEventListener('submit', function(e){
      e.preventDefault();
      var out = document.getElementById('postMessage');
      var type = form.querySelector('input[name="type"]:checked');
      if(!type){ out.style.color='red'; out.textContent='Please select a type.'; return }
      
      var newListing = {
        id: 'u' + Math.random().toString(36).substr(2, 9),
        type: type.value,
        title: form.title.value.trim(),
        price: Number(form.price.value),
        location: form.location.value.trim(),
        shortDescription: form.shortDescription.value.trim(),
        fullDescription: form.fullDescription.value.trim(),
        images: [],
        amenities: form.amenities.value.split(',').map(function(a){ return a.trim() }).filter(function(a){ return a })
      };
      if(type.value === 'room' && form.roommateDetails.value.trim()){
        newListing.roommateDetails = form.roommateDetails.value.trim();
      }
      if(form.bedrooms.value) newListing.bedrooms = Number(form.bedrooms.value);
      if(form.bathrooms.value) newListing.bathrooms = Number(form.bathrooms.value);
      
      // Handle image files (if any) - read as data URLs so they persist in localStorage
      var fileInput = document.getElementById('imageFiles') || form.querySelector('input[name="images"]');
      var files = fileInput && fileInput.files && fileInput.files.length ? Array.from(fileInput.files) : [];

      function readAndResizeFiles(files){
        var maxW = 1600, maxH = 1200, quality = 0.78;
        return Promise.all(files.map(function(f){ return resizeImage(f, maxW, maxH, quality); }));
      }

      if(files.length){
        // read & resize images
        readAndResizeFiles(files).then(function(results){
          var total = results.reduce(function(s, r){ return s + (r.size||0); }, 0);
          var maxTotal = 6 * 1024 * 1024; // 6MB total recommended for localStorage
          if(total > maxTotal){
            out.style.color='orange';
            out.textContent = 'Warning: images are large and may not persist reliably in localStorage.';
          }
          newListing.images = results.map(function(r){ return r.data });
          // also refresh previews to use resized data URLs
          try{ if(previewEl){ previewEl.innerHTML=''; newListing.images.slice(0,6).forEach(function(d){ addPreview(d); }); } }catch(e){}
          finalizeListing(newListing, out, form, type);
        }).catch(function(err){
          console.error('Image process error', err);
          out.style.color='red'; out.textContent = 'Failed to process images. Try smaller files.';
        });
      } else {
        // No images uploaded: fallback placeholder
        newListing.images = ['https://via.placeholder.com/300x200?text=No+Image'];
        finalizeListing(newListing, out, form, type);
      }
    });
  }

  function finalizeListing(newListing, out, form, type){
    if(type.value === 'room' && form.roommateDetails.value.trim()){
      newListing.roommateDetails = form.roommateDetails.value.trim();
    }
    if(form.bedrooms.value) newListing.bedrooms = Number(form.bedrooms.value);
    if(form.bathrooms.value) newListing.bathrooms = Number(form.bathrooms.value);
    window.listings.unshift(newListing);
    // Save to localStorage so new listings persist
    try{ localStorage.setItem('rentshareListings', JSON.stringify(window.listings)); }catch(e){ console.warn('LocalStorage save failed', e); }
    out.style.color='green'; out.textContent='Listing posted! View it on ' + (type.value === 'rental' ? 'rentals.html' : 'rooms.html');
    form.reset();
  }

  document.addEventListener('DOMContentLoaded', function(){
    var page = document.body.getAttribute('data-page');
    if(page === 'index'){
      renderFeatured();
      handleSearchOnIndex();
    }
    if(page === 'listings'){
      applyQueryFilters();
    }
    if(page === 'details'){
      renderDetails();
      handleContactForm();
    }
    if(page === 'post-listing'){
      handlePostListingForm();
    }
  });

})();
