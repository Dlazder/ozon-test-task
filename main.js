const progress = document.querySelector('.progress');
const valueInput = document.querySelector('.control:nth-child(1)');
const animateToggle = document.querySelector('.control:nth-child(2)');
const hideToggle = document.querySelector('.control:nth-child(3)');


animateToggle.addEventListener('click', (e) => {
	if (e.target.checked) {
		progress.classList.add('animated');
	} else progress.classList.remove('animated');
})

hideToggle.addEventListener('click', (e) => {
	if (e.target.checked) {
		progress.classList.add('hidden');
	} else progress.classList.remove('hidden');
})

valueInput.addEventListener('input', (e) => {
	let digits = e.target.value.replace(/\D/g, '');

	if (Number(digits) > 100) digits = '100';

	e.target.value = digits;

	if (progress.classList.contains('animated')) return

	progress.style.setProperty('--value', Number(digits) || 0);
})