const toggleBtn = document.getElementById('theme-toggle');
const body = document.body;

if (localStorage.getItem('theme') === 'dark') {
  body.classList.add('dark-mode');
}

toggleBtn.addEventListener('click', function () {
  body.classList.toggle('dark-mode');

  if (body.classList.contains('dark-mode')) {
    localStorage.setItem('theme', 'dark');
  } else {
    localStorage.setItem('theme', 'light');
  }
});

const registerForm = document.getElementById('register-form');

if (registerForm) {
  registerForm.addEventListener('submit', function (e) {
    e.preventDefault();

    const messageBox = document.getElementById('form-message');

    messageBox.style.display = 'none';
    messageBox.className = 'message-box';
    messageBox.innerHTML = '';

    const email = document.getElementById('email').value;
    const mobile = document.getElementById('mobile').value;
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirm-password').value;

    let errors = [];

    if (mobile.length !== 11 || !mobile.startsWith('09')) {
      errors.push('شماره موبایل باید ۱۱ رقم باشد و با ۰۹ شروع شود.\n');
    }

    if (!email.includes('@') || !email.includes('.')) {
      errors.push('لطفاً یک ایمیل معتبر وارد کنید.');
    }

    if (password.length < 6) {
      errors.push('رمز عبور باید حداقل ۶ کاراکتر باشد.');
    }

    if (password !== confirmPassword) {
      errors.push('رمز عبور و تکرار آن مطابقت ندارند.');
    }

    if (errors.length > 0) {
      messageBox.innerHTML = errors.join('<br>');
      messageBox.classList.add('error');
    } else {
      messageBox.textContent = 'ثبت نام شما با موفقیت انجام شد';
      messageBox.classList.add('success');
      const submitBtn = document.querySelector('.btn-submit');
      submitBtn.disabled = true;
      submitBtn.textContent = 'لطفاً صبر کنید...';
      setTimeout(function () {
        window.location.href = 'login.html';
      }, 2000);
    }
  });
}

const loginForm = document.getElementById('login-form');
if (loginForm) {
  loginForm.addEventListener('submit', function (e) {
    e.preventDefault();

    const messageBox = document.getElementById('form-message');

    messageBox.style.display = 'none';
    messageBox.className = 'message-box';
    messageBox.innerHTML = '';

    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    let errors = [];
    if (!email.includes('@') || !email.includes('.')) {
      errors.push('ایمیل صحیح نیست.');
    }
    if (email === '' || password === '') {
      errors.push('لطفا اطلاعات لازم را وارد کنید.');
    }

    if (errors.length > 0) {
      messageBox.innerHTML = errors.join('<br>');
      messageBox.classList.add('error');
    } else {
      messageBox.textContent = 'با موفقیت وارد شدید!';
      messageBox.classList.add('success');
      const submitBtn = document.querySelector('.btn-submit');
      submitBtn.disabled = true;
      submitBtn.textContent = 'لطفاً صبر کنید...';
      setTimeout(function () {
        window.location.href = 'index.html';
      }, 2000);
    }
  });
}

const acc = document.getElementsByClassName('faq-question');

for (let i = 0; i < acc.length; i++) {
  acc[i].addEventListener('click', function () {
    this.classList.toggle('active');
    const panel = this.nextElementSibling;

    if (panel.style.maxHeight) {
      panel.style.maxHeight = null;
    } else {
      panel.style.maxHeight = panel.scrollHeight + 'px';
    }
  });
}

let slideIndex = 1;
let slideTimer;

if (document.querySelector('.slider-container')) {
  showSlides(slideIndex);
  startAutoSlide();
}

function moveSlide(n) {
  showSlides((slideIndex += n));

  clearInterval(slideTimer);
  startAutoSlide();
}

function showSlides(n) {
  let i;
  let slides = document.getElementsByClassName('slide');

  if (!slides || slides.length === 0) return;

  if (n > slides.length) {
    slideIndex = 1;
  }
  if (n < 1) {
    slideIndex = slides.length;
  }

  for (i = 0; i < slides.length; i++) {
    slides[i].style.display = 'none';
    slides[i].classList.remove('active');
  }

  slides[slideIndex - 1].style.display = 'block';
  slides[slideIndex - 1].classList.add('active');
}

function startAutoSlide() {
  slideTimer = setInterval(function () {
    moveSlide(1);
  }, 5000);
}
