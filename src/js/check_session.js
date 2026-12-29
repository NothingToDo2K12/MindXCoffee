checkSession = () => {
    if (userSession) {
        const now = new Date().getTime();
        // Kiểm tra nếu phiên người dùng đã hết hạn
        if (now > userSession.expiry) {
            localStorage.removeItem('user_session');
            window.location.href = './login.html';
        }
        else {
            console.log("Phiên người dùng còn hiệu lực");
        }
    }
    else {
        console.log("Không có phiên người dùng");
        window.location.href = './login.html';
    }
}
