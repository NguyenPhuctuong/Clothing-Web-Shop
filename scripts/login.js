function login() {
  const email = document.getElementById("email").value;
  const pass = document.getElementById("password").value;

  if (email && pass) {
    alert("Đăng nhập thành công!");
  } else {
    alert("Nhập đầy đủ thông tin!");
  }
}
