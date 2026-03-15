// 1. دالة إرسال الرسالة ونشرها في الصندوق
function sendIt() {
    let box = document.getElementById("userMessage");
    let chat = document.getElementById("chatBox");

    // التأكد من أن المربع ليس فارغاً (تجنب إرسال رسائل بيضاء)
    if (box.value.trim() !== "") {
        
        // إنشاء عنصر "div" جديد ليكون هو بالونة الرسالة
        let newMsg = document.createElement("div");
        
        // إعطاء الرسالة التنسيق (الملابس) من الـ CSS
        newMsg.className = "message";
        
        // وضع النص داخل البالونة
        newMsg.innerText = "أنا: " + box.value;

        // وضع البالونة داخل صندوق الدردشة الكبير
        chat.appendChild(newMsg);

        // مسح مربع الكتابة ليكون جاهزاً للرسالة التالية
        box.value = "";

        // جعل الصندوق ينزل للأسفل آلياً لرؤية آخر رسالة وصلت
        chat.scrollTop = chat.scrollHeight;
    }
}

// 2. دالة إضافية لمسح المحادثة بالكامل
function clearChat() {
    document.getElementById("chatBox").innerHTML = "";
}

// 3. مراقب لوحة المفاتيح: للإرسال عند الضغط على Enter
document.addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        sendIt();
    }
})



// 1. عند تشغيل الصفحة، قم بتحميل الرسائل القديمة فوراً
window.onload = function() {
    let savedMessages = localStorage.getItem("chatHistory");
    if (savedMessages) {
        document.getElementById("chatBox").innerHTML = savedMessages;
    }
};

function sendIt() {
    let box = document.getElementById("userMessage");
    let chat = document.getElementById("chatBox");

    if (box.value.trim() !== "") {
        let newMsg = document.createElement("div");
        newMsg.className = "message";
        newMsg.innerText = "أنا: " + box.value;
        chat.appendChild(newMsg);

        // 2. احفظ شكل "صندوق الدردشة" بالكامل بعد كل رسالة جديدة
        localStorage.setItem("chatHistory", chat.innerHTML);

        box.value = "";
        chat.scrollTop = chat.scrollHeight;
    }
}

function clearChat() {
    if (confirm("هل تريد مسح السجل نهائياً؟")) {
        document.getElementById("chatBox").innerHTML = "";
        localStorage.removeItem("chatHistory"); // مسح الذاكرة أيضاً
    }
}
