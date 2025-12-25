document.getElementById('simpleForm').addEventListener('submit', function(e) {
    e.preventDefault(); // منع تحديث الصفحة
    
    const status = document.getElementById('status');
    const btn = this.querySelector('button');

    btn.innerText = 'Sending...';
    
    // محاكاة إرسال واقعية
    setTimeout(() => {
        this.style.display = 'none'; // إخفاء النموذج
        status.classList.remove('hidden'); // إظهار رسالة النجاح
    }, 1000);
});