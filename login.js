let email = document.getElementById(`email`);
let password = document.getElementById(`password`);

// console.log(email);
// console.log(password);

let loginForm = document.getElementById(`login`);
// console.log(loginForm);

let users = JSON.parse(localStorage.getItem(`users`)) || [];
console.log(users);

loginForm.addEventListener(`submit`, (e) => {
  e.preventDefault();
  let user = users.find(
    (user) => user.email === email.value && user.password === password.value,
  );
  console.log(user);

  if (user) {
    alert(`Đăng nhập thành công !`);
    window.location.href = "index.html";
    localStorage.setItem(`isLogged`, JSON.stringify(user));
  } else {
    let error = document.getElementById(`error`);
    error.style.display = "block";
    error.textContent = "Thông tin tài khoản hoặc mật khẩu không chính xác";

    // setTimeout

    setTimeout(() => {
      error.style.display = "none";
    }, 2000);
  }
});
