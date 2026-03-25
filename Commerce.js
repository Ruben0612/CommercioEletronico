
    function aumenta(id) {
      var elemento = document.getElementById(id);
      var valore = parseInt(elemento.innerText);
      elemento.innerText = valore + 1;
    }

    // Diminuisce la quantità, ma non va mai sotto 1
    function diminuisci(id) {
      var elemento = document.getElementById(id);
      var valore = parseInt(elemento.innerText);
      if (valore > 1) {
        elemento.innerText = valore - 1;
      }
    }