(function() {
        const spiritualMessages = [
            "🌙 تقبل الله صيامكم وقيامكم، وأعاد عليكم العيد بالخير واليُمْن والإيمان 🌙",
            "✨ اللهم اجعل هذا العيد فاتحة خير ورحمة، واجمعنا بأحبابنا في ظل عرشك ✨",
            "🕌 كل عام وأنتم إلى الله أقرب، عيد فطر مبارك، غفر الله لنا ولكم 🕌",
            "🌸 أسأل الله أن يملأ قلبكم فرحاً، ويجعل أيامكم نعيماً، ويتقبل طاعاتكم 🌸",
            "⭐️ جعل الله عيدكم مباركاً، وأسعد قلوبكم، وتقبل دعاءكم، وبلغكم ليلة القدر ⭐️",
            "💫 تقبل الله منا ومنكم، وجعلنا وإياكم من الفائزين برضوانه والمنعم عليهم بجناته 💫",
            "🕋 أعاده الله علينا وعليكم بالتقوى والإيمان، وأدام علينا نعمة الأمن والأمان 🕋",
            "🌟 اللهم اجعلنا من عتقائك من النار، واجعل هذا العيد شفيعاً لنا يوم القيامة 🌟",
            "🤲 أطيب التهاني بمناسبة حلول عيد الفطر، أعاننا الله وإياكم على صيام رمضان القادم 🤲",
            "🌙 كل عام وأنتم بخير، رزقكم الله طاعة دائمة، وجمعنا وإياكم في الفردوس الأعلى 🌙"
        ];

        const btn = document.getElementById('blessTrigger');
        
        function showElegantToast(message) {
            const toast = document.createElement('div');
            toast.innerHTML = `<i class="fas fa-crown" style="margin-left: 8px;"></i> ${message} <i class="fas fa-crown" style="margin-right: 8px;"></i>`;
            toast.style.position = 'fixed';
            toast.style.bottom = '30px';
            toast.style.left = '50%';
            toast.style.transform = 'translateX(-50%)';
            toast.style.backgroundColor = '#161e2c';
            toast.style.color = '#f7eace';
            toast.style.padding = '14px 26px';
            toast.style.borderRadius = '70px';
            toast.style.fontFamily = "'Tajawal', sans-serif";
            toast.style.fontWeight = '600';
            toast.style.fontSize = '0.95rem';
            toast.style.boxShadow = '0 20px 35px -10px black, 0 0 0 1px #e4b363, 0 0 0 3px rgba(212,175,55,0.2)';
            toast.style.backdropFilter = 'blur(16px)';
            toast.style.zIndex = '10001';
            toast.style.direction = 'rtl';
            toast.style.textAlign = 'center';
            toast.style.maxWidth = '90vw';
            toast.style.whiteSpace = 'normal';
            toast.style.wordBreak = 'break-word';
            toast.style.lineHeight = '1.5';
            toast.style.letterSpacing = '0.2px';
            toast.style.border = '1px solid rgba(212,175,55,0.7)';
            document.body.appendChild(toast);
            
            setTimeout(() => {
                toast.style.transition = 'opacity 0.5s ease';
                toast.style.opacity = '0';
                setTimeout(() => {
                    if (toast && toast.remove) toast.remove();
                }, 500);
            }, 3300);
        }

        function createFloatingBless() {
            const icons = ['✨', '⭐', '🌟', '💫', '🕌', '🌙', '🤲', '🍃', '🌹'];
            const randomIcon = icons[Math.floor(Math.random() * icons.length)];
            const floatDiv = document.createElement('div');
            floatDiv.className = 'floating-noor';
            floatDiv.innerHTML = randomIcon;
            floatDiv.style.left = Math.random() * window.innerWidth + 'px';
            floatDiv.style.bottom = '-10px';
            floatDiv.style.fontSize = (Math.random() * 20 + 14) + 'px';
            floatDiv.style.opacity = '0.7';
            floatDiv.style.filter = 'drop-shadow(0 0 4px gold)';
            document.body.appendChild(floatDiv);
            
            setTimeout(() => {
                if (floatDiv && floatDiv.remove) floatDiv.remove();
            }, 2200);
        }

        function launchBlessing() {
            const randomIndex = Math.floor(Math.random() * spiritualMessages.length);
            const msg = spiritualMessages[randomIndex];
            showElegantToast(msg);
            
            const sparkCount = Math.floor(Math.random() * 15) + 18;
            for (let i = 0; i < sparkCount; i++) {
                setTimeout(() => createFloatingBless(), i * 55);
            }
            
            btn.style.transform = 'scale(0.97)';
            setTimeout(() => {
                btn.style.transform = 'scale(1)';
            }, 120);
        }

        btn.addEventListener('click', launchBlessing);
        
        setTimeout(() => {
            const welcomeMsg = "🌙 تقبل الله طاعاتكم، عيد فطر مبارك عليكم، أعاده الله بالخير 🌙";
            showElegantToast(welcomeMsg);
            for (let i = 0; i < 12; i++) {
                setTimeout(() => createFloatingBless(), i * 90);
            }
        }, 700);
        
        console.log("%c✨ عيد فطر مبارك | تحفة فنية روحية - تصميم حصري لا يضاهى ✨", "color:#e9bc6e; font-size:15px; font-weight:bold; font-family:'Tajawal'");
    })();