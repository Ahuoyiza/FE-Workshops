     function copyCode(btn) {
            const pre = btn.nextElementSibling;
            const code = pre.textContent;
            
            navigator.clipboard.writeText(code).then(() => {
                const originalText = btn.textContent;
                btn.textContent = "COPIED!";
                btn.classList.add('bg-green-600');
                btn.classList.remove('bg-neutral-700');
                
                setTimeout(() => {
                    btn.textContent = originalText;
                    btn.classList.remove('bg-green-600');
                    btn.classList.add('bg-neutral-700');
                }, 2000);
            });
        }