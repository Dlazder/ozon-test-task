const DEFAULT_VALUE = 75;
const progressElement = document.querySelector('.progress');
const valueInput = document.querySelector('.control:nth-child(1) input');
const animateToggle = document.querySelector('.control:nth-child(2) input');
const hideToggle = document.querySelector('.control:nth-child(3) input');

valueInput.value = DEFAULT_VALUE;

const progress = new Progress(progressElement, {
	value: DEFAULT_VALUE,
	animated: animateToggle.checked,
	hidden: hideToggle.checked,
});

valueInput.addEventListener('input', () => {
	const digits = valueInput.value.replace(/\D/g, '').slice(0, 3);
	const value = digits === '' ? 0 : Math.min(100, Number(digits));

	valueInput.value = digits === '' ? '' : String(value);
	progress.setState({ value });
});

valueInput.addEventListener('blur', () => {
	valueInput.value = String(progress.value);
});

animateToggle.addEventListener('change', () => {
	progress.setState({ animated: animateToggle.checked });
});

hideToggle.addEventListener('change', () => {
	progress.setState({ hidden: hideToggle.checked });
});
