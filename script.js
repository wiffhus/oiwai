document.addEventListener('DOMContentLoaded', () => {
    const crackerBtn = document.getElementById('cracker-btn');
    const confettiArea = document.getElementById('confetti-area');
    const countDisplay = document.getElementById('count-display');
    const goalMessage = document.getElementById('goal-message');
    
    let clickCount = 0;
    const GOAL_COUNT = 10; // ゴールまでの連打回数

    // カラフルな紙吹雪の色
    const colors = ['#ffc0cb', '#f08080', '#afeeee', '#ffd700', '#98fb98']; 

    /**
     * 紙吹雪をランダムな位置に作成し、アニメーションを開始する
     * @param {number} x - クリック位置のX座標
     * @param {number} y - クリック位置のY座標
     */
    function createConfetti(x, y) {
        // 一度のクリックで5〜10個の紙吹雪を生成
        const numConfetti = Math.floor(Math.random() * 6) + 5; 
        
        for (let i = 0; i < numConfetti; i++) {
            const confetti = document.createElement('div');
            confetti.classList.add('confetti');
            
            // ランダムな色を設定
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            
            // ボタンのクリック位置を基準にランダムな初期位置を設定
            const offsetX = (Math.random() - 0.5) * 50; // -25pxから25pxの範囲
            const offsetY = (Math.random() - 0.5) * 50;
            
            // paper-events: none を設定しているため、clientX/Yは使わず、ボタン位置で設定
            const rect = crackerBtn.getBoundingClientRect();
            const startX = rect.left + rect.width / 2 + offsetX;
            const startY = rect.top + rect.height / 2 + offsetY;
            
            confetti.style.left = `${startX}px`;
            confetti.style.top = `${startY}px`;
            
            // ランダムなサイズと形状（今回は全て丸）
            const size = Math.floor(Math.random() * 10) + 5; // 5pxから14px
            confetti.style.width = `${size}px`;
            confetti.style.height = `${size}px`;
            confetti.style.borderRadius = '50%';
            
            // ランダムなアニメーションの遅延と継続時間を設定
            confetti.style.animationDelay = `${Math.random() * 0.5}s`;
            confetti.style.animationDuration = `${Math.random() * 2 + 1.5}s`;

            confettiArea.appendChild(confetti);

            // アニメーションが終了したら要素を削除してDOMをクリーンアップ
            confetti.addEventListener('animationend', () => {
                confetti.remove();
            });
        }
    }

    // クラッカーボタンのクリックイベント
    crackerBtn.addEventListener('click', (event) => {
        if (clickCount >= GOAL_COUNT) {
            // ゴール後は何もしない
            return;
        }

        clickCount++;
        countDisplay.textContent = `連打回数: ${clickCount}回`;

        // クリックした位置（画面全体に対する相対位置）を渡す
        createConfetti(event.clientX, event.clientY);

        if (clickCount >= GOAL_COUNT) {
            // ゴール達成！
            crackerBtn.disabled = true;
            crackerBtn.textContent = 'お祝い完了！🥳';
            crackerBtn.style.backgroundColor = '#90ee90'; // ライトグリーンに変更

            // ゴールメッセージを表示
            goalMessage.classList.remove('hidden');
        }
    });

    // ページロード時にも少し紙吹雪を降らせる演出
    setTimeout(() => {
        for (let i = 0; i < 20; i++) {
            createConfetti(window.innerWidth / 2, window.innerHeight / 2);
        }
    }, 500);
});