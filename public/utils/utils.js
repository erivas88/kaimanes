$(document).ready(function() {

    document.addEventListener("DOMContentLoaded", function() {
       var tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
       var tooltipList = tooltipTriggerList.map(function(tooltipTriggerEl) {
          return new bootstrap.Tooltip(tooltipTriggerEl);
       });
    });
 
    // El modal de bienvenida se muestra una sola vez por día en cada navegador.
    const today = new Date().toISOString().split('T')[0];
    let yaMostrado = false;
    try { yaMostrado = localStorage.getItem('modalLastShown') === today; } catch (e) {}

    if (!yaMostrado) {
       $('#welcome').modal('show');
       try { localStorage.setItem('modalLastShown', today); } catch (e) {}
    }


    function detectZoom() {
        const zoom = Math.round(window.devicePixelRatio * 100);
        if (zoom < 100) {
          alert("Por favor, restablezca el zoom al 100% para una mejor visualización.");
        }
      }
      
      window.addEventListener('load', detectZoom);
      window.addEventListener('resize', detectZoom);
 });