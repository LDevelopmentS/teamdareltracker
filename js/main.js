import { mountChrome } from './modules/layout.js';
import { initTheme } from './modules/theme.js';
import { Thread } from './modules/thread.js';
import { initForm } from './modules/form.js';

mountChrome();
initTheme();
new Thread().init();
initForm();
