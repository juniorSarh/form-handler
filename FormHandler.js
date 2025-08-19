export class FormHandler {
  constructor(formId) {
    this.form = document.getElementById(formId);
  }

  validateEmail(email) {
   
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailPattern.test(email);
  }

  validateName(name) {
    
    const namePattern = /^[A-Za-z][A-Za-z\s'-]*$/;
    return namePattern.test(name);
  }

  validateForm() {
    const fullName = this.form.elements['fullName'].value.trim();
    const email = this.form.elements['email'].value.trim();
    const password = this.form.elements['password'].value.trim();

    if (!fullName || !email || !password) {
      alert('Please complete all required fields.');
      return false;
    }

    if (!this.validateName(fullName)) {
      alert('Full Name should not start with a number or special character.');
      return false;
    }

    if (!this.validateEmail(email)) {
      alert('Please enter a valid email address.');
      return false;
    }

    return true;
  }

  saveToLocalStorage() {
    const formData = {
      fullName: this.form.elements['fullName'].value.trim(),
      email: this.form.elements['email'].value.trim(),
      password: this.form.elements['password'].value.trim()
    };
    localStorage.setItem('formData', JSON.stringify(formData));
  }

  getFormData() {
    const data = localStorage.getItem('formData');
    if (data) {
      const parsedData = JSON.parse(data);
      console.log('Stored Form Data:', parsedData);
    } else {
      console.log('No data found in local storage.');
    }
  }
}

