const vscode = require('vscode');
const path = require('path');

function activate(context) {
    const disposable = vscode.commands.registerCommand('gams-mpsge.runFile', function () {
        const editor = vscode.window.activeTextEditor;
        if (!editor) return;

        const filePath = editor.document.fileName;
        const fileDir = path.dirname(filePath);
        const fileNameNoExt = path.basename(filePath, path.extname(filePath));

        const config = vscode.workspace.getConfiguration('gams-mpsge');
        const gamsPath = config.get('gamsPath', 'C:\\GAMS\\52\\gams.exe');

        let terminal = vscode.window.terminals.find(t => t.name === 'GAMS');
        if (!terminal) {
            terminal = vscode.window.createTerminal('GAMS');
        }
        terminal.show();
        terminal.sendText(`cd "${fileDir}"; & "${gamsPath}" "${filePath}" o "${fileDir}\\${fileNameNoExt}.lst"`);
    });

    context.subscriptions.push(disposable);
}

function deactivate() {}

module.exports = { activate, deactivate };
