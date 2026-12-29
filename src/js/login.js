
const inpEmail = document.querySelector(".inp-email");
const inpPwd = document.querySelector(".inp-pwd");
const loginForm = document.querySelector("#login-form");

const now = new Date().getTime();

if (now < userSession?.expiry) {
    window.location.href = "./index.html";
}


function handleLogin(event) {
    event.preventDefault(); // Ngăn chặn hành vi mặc định của form

    let email = inpEmail.value.trim();
    let password = inpPwd.value;

    // Kiểm tra các trường có trống không
    if (!email || !password) {
        alert("Vui lòng điền đủ các trường");
        return;
    }

    // Đăng nhập với Firebase Auth
    firebase.auth().signInWithEmailAndPassword(email, password)
        .then((userCredential) => {
            // Signed in
            var user = userCredential.user;
            alert("Đăng nhập thành công");

            // Thiết lập phiên hoặc lưu thông tin đăng nhập
            // Tạo đối tượng user session
            const userSession = {
                user: {
                    uid: user.uid,
                    email: user.email,
                    displayName: user.displayName
                },
                expiry: new Date().getTime() + 2 * 60 * 60 * 1000 // 2 tiếng
            };

            // Lưu vào localStorage
            localStorage.setItem('user_session', JSON.stringify(userSession));

            // Chuyển hướng tới trang chủ
            window.location.href = "./index.html";
        })
        .catch((error) => {
            if (error.code === "auth/invalid-credential" || error.code === "auth/wrong-password") {
                alert("Email hoặc mật khẩu không đúng");
            } else if (error.code === "auth/user-not-found") {
                alert("Tài khoản không tồn tại");
            } else if (error.code === "auth/invalid-email") {
                alert("Email không hợp lệ");
            } else {
                alert("Đăng nhập thất bại");
                console.error(error);
            }
        });

}

loginForm.addEventListener("submit", handleLogin);
