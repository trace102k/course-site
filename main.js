const btn = document.querySelector('.smoother')
const switchBtn = document.querySelector(
	'.four-block-footer-choose-switcher-btn'
)

window.addEventListener('scroll', () => {
	if (window.scrollY > 500) {
		btn.style.display = 'block'
	} else {
		btn.style.display = 'none'
	}
})

btn.addEventListener('click', () => {
	window.scrollTo({
		top: 0,
		behavior: 'smooth',
	})
})

switchBtn.addEventListener('click', () => {
	if (switchBtn.style.right === '0px') {
		switchBtn.style.removeProperty('right')
		switchBtn.style.left = '0px'
	} else {
		switchBtn.style.removeProperty('left')
		switchBtn.style.right = '0px'
	}
})
