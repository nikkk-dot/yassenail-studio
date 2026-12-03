
const SUPABASE_URL = "https://vvjbwhleqvmczjrcnirf.supabase.co";
const SUPABASE_KEY = "sb_publishable_JipprU1UD83q2sCswR9Log_13fubDhD";

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);

// LOGIN OWNER
const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", async function(event) {
        event.preventDefault();

        const email = document.getElementById("email").value;
        const password = document.getElementById("password").value;
        const message = document.getElementById("loginMessage");

        message.textContent = "Sedang login...";

        const { error } = await supabaseClient.auth.signInWithPassword({
            email,
            password
        });

        if (error) {
            message.textContent = "Login gagal. Periksa email dan password.";
            return;
        }

        window.location.href = "admin.html";
    });
}

// CEK LOGIN DI HALAMAN ADMIN
if (window.location.pathname.endsWith("admin.html")) {
    supabaseClient.auth.getSession().then(({ data }) => {
        if (!data.session) {
            window.location.href = "login.html";
        }
    });
}
// RESET PASSWORD
const forgotPassword = document.getElementById("forgotPassword");

if (forgotPassword) {
    forgotPassword.addEventListener("click", async function(event) {
        event.preventDefault();

        const email = document.getElementById("email").value;

        if (!email) {
            alert("Masukkan email terlebih dahulu!");
            return;
        }

        const { error } = await supabaseClient.auth.resetPasswordForEmail(email, {
        redirectTo: "https://nikkk-dot.github.io/yassenail-studio/reset-password.html"
        });

        if (error) {
            alert("Gagal mengirim email reset password: " + error.message);
        } else {
            alert("Link reset password berhasil dikirim ke email kamu!");
        }
    });
}
// UPDATE PASSWORD BARU
const resetForm = document.getElementById("resetForm");

if (resetForm) {
    resetForm.addEventListener("submit", async function(event) {
        event.preventDefault();

        const newPassword = document.getElementById("newPassword").value;
        const message = document.getElementById("resetMessage");

        message.textContent = "Menyimpan password...";

        const { error } = await supabaseClient.auth.updateUser({
            password: newPassword
        });

        if (error) {
            message.textContent = "Gagal: " + error.message;
        } else {
            message.textContent = "Password berhasil diubah! Silakan login.";
            setTimeout(() => {
                window.location.href = "login.html";
            }, 2000);
        }
    });
}
// LOGOUT OWNER
async function logoutAdmin() {
    await supabaseClient.auth.signOut();
    window.location.href = "login.html";
}