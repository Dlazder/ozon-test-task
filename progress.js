(function () {
	const MIN_VALUE = 0;
	const MAX_VALUE = 100;
	const DEFAULT_VALUE = 75;

	function clampValue(value) {
		const number = Number(value);
		if (!Number.isFinite(number)) return MIN_VALUE;

		return Math.min(MAX_VALUE, Math.max(MIN_VALUE, number));
	}

	class Progress {
		constructor(element, { value = DEFAULT_VALUE, animated = false, hidden = false } = {}) {
			this.element = element;

			element.setAttribute('role', 'progressbar');
			element.setAttribute('aria-valuemin', MIN_VALUE);
			element.setAttribute('aria-valuemax', MAX_VALUE);

			this.setState({ value, animated, hidden });
		}

		get state() {
			return {
				value: this.value,
				animated: this.animated,
				hidden: this.hidden,
			};
		}

		setState({ value = this.value, animated = this.animated, hidden = this.hidden } = {}) {
			this.value = clampValue(value);
			this.animated = Boolean(animated);
			this.hidden = Boolean(hidden);

			this.#render();

			return this;
		}

		#render() {
			const { element } = this;

			element.style.setProperty('--value', this.value);
			element.classList.toggle('animated', this.animated);
			element.classList.toggle('hidden', this.hidden);
			element.setAttribute('aria-valuenow', this.value);
		}
	}

	window.Progress = Progress;
})();
