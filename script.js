const imagePicker = document.getElementById('imagePicker');
const previewImg = document.getElementById('preview-img');
const nameInput = document.getElementById('nameInput');
const displayName = document.getElementById('display-name');
const downloadBtn = document.getElementById('downloadBtn');

// 1. ഫോട്ടോ പ്രിവ്യൂ
imagePicker.addEventListener('change', function() {
    const file = this.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            previewImg.src = e.target.result;
        }
        reader.readAsDataURL(file);
    }
});

// 2. പേര് അപ്‌ഡേറ്റ് ചെയ്യുക
nameInput.addEventListener('input', function() {
    displayName.innerText = this.value || "നിങ്ങളുടെ പേര്";
});

// 3. ഡൗൺലോഡ് ഫീച്ചർ (Canvas ഉപയോഗിച്ച്)
downloadBtn.addEventListener('click', function() {
    const canvas = document.getElementById('mainCanvas');
    const ctx = canvas.getContext('2d');
    const frame = document.getElementById('frame-overlay');

    // ക്യാൻവാസ് സൈസ് സെറ്റ് ചെയ്യുക
    canvas.width = 1080;
    canvas.height = 1350;

    // A. ഫോട്ടോ വരയ്ക്കുക (ആദ്യം താഴെ)
    if (previewImg.src) {
        ctx.drawImage(previewImg, 50, 50, 980, 900); // CSS-ലെ അതേ അളവുകൾ നൽകുക
    }

    // B. ഫ്രെയിം വരയ്ക്കുക (മുകളിൽ)
    ctx.drawImage(frame, 0, 0, 1080, 1350);

    // C. പേര് വരയ്ക്കുക
    ctx.fillStyle = "#000000"; // അക്ഷരത്തിന്റെ നിറം
    ctx.font = "bold 80px Arial";
    ctx.textAlign = "center";
    ctx.fillText(nameInput.value || "നിങ്ങളുടെ പേര്", 540, 1200); // 540 എന്നത് സെന്റർ ആണ്

    // D. ഫയൽ സേവ് ചെയ്യുക
    const link = document.createElement('a');
    link.download = 'my-photo-frame.png';
    link.href = canvas.toDataURL();
    link.click();
});