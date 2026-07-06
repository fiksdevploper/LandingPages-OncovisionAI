// faq info
document.addEventListener("DOMContentLoaded", () => {
    const faqItems = document.querySelectorAll(".faq-item");

    faqItems.forEach(item => {
        const questionBtn = item.querySelector(".faq-question");
        const collapseWrapper = item.querySelector(".faq-collapse");

        questionBtn.addEventListener("click", () => {
            const isActive = item.classList.contains("active");

            // 1. TENTUKAN: Tutup semua item lain yang sedang terbuka (Efek Solo Accordion)
            faqItems.forEach(otherItem => {
                if (otherItem !== item && otherItem.classList.contains("active")) {
                    otherItem.classList.remove("active");
                    otherItem.querySelector(".faq-collapse").style.height = "0px";
                }
            });

            // 2. TOGGLE item yang sedang diklik
            if (isActive) {
                item.classList.remove("active");
                collapseWrapper.style.height = "0px";
            } else {
                item.classList.add("active");
                //scrollHeight mengambil tinggi asli konten di dalamnya secara dinamis
                collapseWrapper.style.height = collapseWrapper.scrollHeight + "px";
            }
        });
    });
});

// Animate the scan-viewer signature element: draw bounding box + tick confidence.
function playScan() {
    const box = document.getElementById('scanBox');
    const conf = document.getElementById('confVal');
    const objCount = document.getElementById('objCount');
    const statusTxt = document.getElementById('statusTxt');
    if (!box) return;

    box.style.transition = 'opacity .4s ease';
    box.style.opacity = '1';
    statusTxt.textContent = 'memproses…';
    objCount.textContent = '0';
    conf.textContent = '0.00';

    let val = 0;
    const target = 0.91;
    const duration = 900;
    const start = performance.now();

    function tick(now) {
        const p = Math.min((now - start) / duration, 1);
        val = target * p;
        conf.textContent = val.toFixed(2);
        if (p < 1) {
            requestAnimationFrame(tick);
        } else {
            conf.textContent = target.toFixed(2);
            objCount.textContent = '1';
            statusTxt.textContent = 'inference complete';
        }
    }
    requestAnimationFrame(tick);
}

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (reduceMotion) {
    const box = document.getElementById('scanBox');
    if (box) { box.style.opacity = '1'; }
    document.getElementById('confVal').textContent = '0.91';
    document.getElementById('objCount').textContent = '1';
    document.getElementById('statusTxt').textContent = 'inference complete';
} else {
    window.addEventListener('load', () => setTimeout(playScan, 400));
    setInterval(() => { if (!reduceMotion) playScan(); }, 6000);
}