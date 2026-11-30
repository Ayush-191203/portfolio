class Theme {
	value = $state<'dark' | 'light'>('dark');
	init() {
		this.value = document.documentElement.classList.contains('dark') ? 'dark' : 'light';
	}
	toggle() {
		this.value = this.value === 'dark' ? 'light' : 'dark';
		document.documentElement.classList.toggle('dark', this.value === 'dark');
		try {
			localStorage.setItem('theme', this.value);
		} catch {
			/* private mode: theme just won't persist */
		}
	}
}
export const theme = new Theme();
