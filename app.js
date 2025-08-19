import { FormHandler } from "./FormHandler";

const formHandler = new FormHandler('formId');


const form = document.getElementById('formId');


const alertContainer = document.createElement('div');
alertContainer.id = 'alertContainer';
document.body.prepend(alertContainer); 

form.addEventListener('submit', function(e) {
  e.preventDefault(); 

 
  alertContainer.innerHTML = '';

  if (formHandler.validateForm()) {
   
    formHandler.saveToLocalStorage();


    const successAlert = document.createElement('div');
    successAlert.className = 'alert alert-success alert-dismissible fade show';
    successAlert.role = 'alert';
    successAlert.innerHTML = `
      Data saved successfully!
      <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
    `;
    alertContainer.appendChild(successAlert);
  } else {

  }


});