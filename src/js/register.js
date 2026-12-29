const inpUsername = document.querySelector(".inp-username");
const inpEmail = document.querySelector(".inp-email");
const inpPwd = document.querySelector(".inp-pwd");
const inpConfirmPwd = document.querySelector(".inp-cf-pw");
const registerForm = document.querySelector("#register-form");

async function handleRegister(event) {
    event.preventDefault();

    const username = inpUsername.value.trim();
    const email = inpEmail.value.trim();
    const password = inpPwd.value;
    const confirmPassword = inpConfirmPwd.value;

    if (!username || !email || !password || !confirmPassword) {
        alert("Vui lòng điền đủ các trường");
        return;
    }
    if (password.length < 6) {
        alert("Mật khẩu phải có ít nhất 6 ký tự");
        return;
    }
    if (password !== confirmPassword) {
        alert("Mật khẩu không khớp");
        return;
    }

    try {
        const userCredential = await firebase.auth().createUserWithEmailAndPassword(email, password);
        const user = userCredential.user;

        await user.updateProfile({ displayName: username });
        await db.collection("users").doc(user.uid).set({
            username,
            email,
            role_id: 2,
            balance: 0,
            createdAt: firebase.firestore.FieldValue.serverTimestamp()
        });

        alert("Đăng ký thành công");
        window.location.href = "./login.html";
    } catch (error) {
        if (error.code === "auth/email-already-in-use") {
            alert("Email này đã được đăng ký");
        } else if (error.code === "auth/invalid-email") {
            alert("Email không hợp lệ");
        } else {
            alert("Đăng ký thất bại");
            console.error(error);
        }
    }
}

registerForm.addEventListener("submit", handleRegister);
