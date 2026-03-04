const displayElement = document.getElementById('pantalla-resultado');

 document.addEventListener('click', evento => {
    if (evento.target.tagName === 'BUTTON') {
        const valorBoton = event.target.dataset.valor;
        
        let datoGuardado = valorBoton;
        displayElement.textContent  += datoGuardado
    } else if (displayElement.textContent === '0') {
        displayElement.textContent = valorBoton
    }     
 })

 document.addEventListener('click', eventolimpio => {
    if(event.target.id === 'btn-limpiar') {
        const pantallaLimpia = event.target.dataset.valor;
        let pantalla = pantallaLimpia;
        displayElement.textContent = '0';
    }
 })
