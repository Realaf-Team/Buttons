const box1 = document.getElementById('animatedBox'); // 矩形
const box2 = document.getElementById('animatedBox2'); // 圆形

let isAnimating = false;   
let isForward = true;      

// 画控制函数
function playAnimation() {
	if (isAnimating) return;
	isAnimating = true;
	box1.classList.remove('white-to-black', 'black-to-white');
	box2.classList.remove('black-to-white-right', 'white-to-black-left');

	void box1.offsetWidth;
	void box2.offsetWidth;

	if (isForward) {
		// 正向：矩形白→黑，圆形黑→白右移
		box1.classList.add('white-to-black');
		box2.classList.add('black-to-white-right');
		isForward = false;
	} else {
		// 反向：矩形黑→白，圆形白→黑左移
		box1.classList.add('black-to-white');
		box2.classList.add('white-to-black-left');
		isForward = true;
	}

	// 1秒后解锁
	setTimeout(() => {
		isAnimating = false;
	}, 1000);
}

// 为矩形和圆形都绑定相同的点击事件
box1.addEventListener('click', playAnimation);
box2.addEventListener('click', playAnimation);