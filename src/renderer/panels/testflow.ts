// The TestFlow Agent runs in TestFlow's web app: the toolbar button and View > TestFlow Agent open it in the browser.
import { registerCommand } from './registry';

registerCommand('view.testflowAgent', () => { void window.sq.app.openTestFlow(); });
