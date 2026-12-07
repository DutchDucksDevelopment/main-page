const terminalBody = document.querySelector('.terminal-body');

const mirror = document.createElement('span');
mirror.style.cssText = 'position:absolute;visibility:hidden;white-space:pre;top:-9999px;';
document.body.appendChild(mirror);

let ta = null;
let block = null;

function update() {
    const cs = getComputedStyle(ta);
    mirror.style.fontFamily = cs.fontFamily;
    mirror.style.fontSize = cs.fontSize;
    mirror.style.fontWeight = cs.fontWeight;
    mirror.style.letterSpacing = cs.letterSpacing;
    mirror.textContent = ta.value.slice(0, ta.selectionStart);
    block.style.left = (ta.offsetLeft + mirror.offsetWidth - ta.scrollLeft) + 'px';
}

function print(text) {
	terminalBody.insertAdjacentHTML('beforeend', `<p class="prompt"><span class="cmd"></span>${text}</p>`);
}
function onKey(e) {
    if (e.key !== 'Enter') return;
    e.preventDefault();

    const command = ta.value;
    const echo = document.createElement('span');
    echo.className = 'cmd';
    echo.textContent = command;
    ta.replaceWith(echo);
    block.remove();
    if (command.trim() === 'clear') {
        terminalBody.querySelectorAll('.prompt').forEach(p => p.remove());
    }
    else if (command.trim() === 'python3 helloworld.py') {
        print("Hello world!")
    }
    else {
		print("Command not found")
	}

    createPromptLine();
}

function createPromptLine() {
    const line = document.createElement('p');
    line.className = 'prompt';
    line.innerHTML = '<span class="user">R0binH00d@pi400</span>:<span class="path">~</span>$ ';

    block = document.createElement('span');
    block.className = 'block-cursor';

    ta = document.createElement('textarea');
    ta.id = 'console';
    ta.rows = 1;

    line.appendChild(ta);
    line.appendChild(block);
    terminalBody.appendChild(line);

    ['input', 'click', 'keyup', 'focus', 'select'].forEach(ev => ta.addEventListener(ev, update));
    ta.addEventListener('keydown', onKey);

    ta.focus();
    update();
}

window.addEventListener('resize', () => ta && update());
createPromptLine();
