// ===== Mobilmeny =====
// Visar och döljer navigeringen när man klickar på "Meny ☰" på små skärmar.
var menuToggle = document.getElementById('menuToggle');
var mainNav = document.getElementById('mainNav');

if (menuToggle && mainNav) {
  menuToggle.addEventListener('click', function () {
    mainNav.classList.toggle('is-open');

    // Berättar för skärmläsare om menyn är öppen eller stängd.
    var isOpen = mainNav.classList.contains('is-open');
    menuToggle.setAttribute('aria-expanded', isOpen);
  });
}

// ===== Filter på menysidan (frivillig påbyggnad) =====
var filterBar = document.getElementById('filterBar');

if (filterBar) {
  var filterButtons = filterBar.querySelectorAll('.filter-btn');
  var menuGroups = document.querySelectorAll('.menu-group');

  for (var i = 0; i < filterButtons.length; i++) {
    filterButtons[i].addEventListener('click', function () {
      var valtFilter = this.getAttribute('data-filter');

      // Markera den klickade knappen som aktiv.
      for (var j = 0; j < filterButtons.length; j++) {
        filterButtons[j].classList.remove('is-active');
      }
      this.classList.add('is-active');

      // Visa bara de avdelningar som matchar filtret.
      for (var k = 0; k < menuGroups.length; k++) {
        var kategori = menuGroups[k].getAttribute('data-category');

        if (valtFilter === 'alla' || kategori === valtFilter) {
          menuGroups[k].style.display = '';
        } else {
          menuGroups[k].style.display = 'none';
        }
      }
    });
  }
}

// ===== Formulärkontroll på bokningssidan =====
var bookingForm = document.getElementById('bookingForm');

if (bookingForm) {
  var nameField = document.getElementById('name');
  var emailField = document.getElementById('email');
  var dateField = document.getElementById('date');
  var timeField = document.getElementById('time');
  var peopleField = document.getElementById('people');
  var confirmation = document.getElementById('confirmation');
  var confirmationText = document.getElementById('confirmationText');

  // Hjälpfunktion: sätt felmeddelande och röd ram på ett fält.
  function setError(field, errorId, message) {
    field.classList.add('has-error');
    document.getElementById(errorId).textContent = message;
  }

  // Hjälpfunktion: ta bort felmeddelande och röd ram.
  function clearError(field, errorId) {
    field.classList.remove('has-error');
    document.getElementById(errorId).textContent = '';
  }

  bookingForm.addEventListener('submit', function (event) {
    event.preventDefault(); // Vi "skickar" inte på riktigt, bara kontrollerar.
    var alltIfyllt = true;

    // --- Namn ---
    if (nameField.value.trim() === '') {
      setError(nameField, 'nameError', 'Fyll i ditt namn');
      alltIfyllt = false;
    } else {
      clearError(nameField, 'nameError');
    }

    // --- E-post ---
    if (emailField.value.trim() === '') {
      setError(emailField, 'emailError', 'Fyll i din e-post');
      alltIfyllt = false;
    } else if (emailField.value.indexOf('@') === -1) {
      setError(emailField, 'emailError', 'E-postadressen måste innehålla ett @');
      alltIfyllt = false;
    } else {
      clearError(emailField, 'emailError');
    }

    // --- Datum ---
    if (dateField.value === '') {
      setError(dateField, 'dateError', 'Välj ett datum');
      alltIfyllt = false;
    } else {
      clearError(dateField, 'dateError');
    }

    // --- Tid ---
    if (timeField.value === '') {
      setError(timeField, 'timeError', 'Välj en tid');
      alltIfyllt = false;
    } else {
      clearError(timeField, 'timeError');
    }

    // --- Antal personer ---
    var antal = parseInt(peopleField.value, 10);
    if (peopleField.value === '') {
      setError(peopleField, 'peopleError', 'Fyll i antal personer');
      alltIfyllt = false;
    } else if (isNaN(antal) || antal < 1 || antal > 8) {
      setError(peopleField, 'peopleError', 'Ange ett antal mellan 1 och 8');
      alltIfyllt = false;
    } else {
      clearError(peopleField, 'peopleError');
    }

    // --- Allt ifyllt: dölj formuläret och visa bekräftelsen ---
    if (alltIfyllt) {
      confirmationText.textContent =
        'Tack ' + nameField.value.trim() + '! ' +
        'Vi har tagit emot din bokning för ' + antal + ' personer den ' +
        dateField.value + ' kl ' + timeField.value + '. ' +
        'Du får en bekräftelse på ' + emailField.value.trim() + '.';

      bookingForm.hidden = true;
      confirmation.hidden = false;
    }
  });
}
