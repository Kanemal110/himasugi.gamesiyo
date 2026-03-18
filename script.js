/* =========================================
   KANEMAL GAME COLLECTION - HOVER EFFECT
========================================= */

document.addEventListener('DOMContentLoaded', function() {
    const gameCards = document.querySelectorAll('.game-card');
    const bgLayer = document.getElementById('page-bg-layer');

    gameCards.forEach(card => {
        // ① マウスがカードに乗った時
        card.addEventListener('mouseenter', function() {
            // HTMLの data-image から画像パスを取得
            const imageUrl = card.getAttribute('data-image');
            
            if (imageUrl) {
                // 背景スクリーンに画像をセットして、フワッと表示させる（不透明度1）
                bgLayer.style.backgroundImage = `url('${imageUrl}')`;
                bgLayer.style.opacity = '1';
            }
        });

        // ② マウスがカードから外れた時
        card.addEventListener('mouseleave', function() {
            // フワッと消す（不透明度0） → これによりCSSの元の黒背景に戻る
            bgLayer.style.opacity = '0';
        });
    });
});