const terminalBody = document.querySelector('.terminal-body');
const terminal = document.querySelector('.terminal');

function toggleFullScreen() {
	const isFullscreen = terminal.classList.toggle("is-fullscreen");
    toggle.textContent = isFullscreen ? "Restore size" : "Fullscreen";
    toggle.setAttribute("aria-pressed", String(isFullscreen));
}

function minimize() {
	terminal.remove()
}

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
	terminalBody.insertAdjacentHTML('beforeend', `<p class="addedprompt"><span class="cmd"></span>${text}</p>`);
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
        terminalBody.querySelectorAll('.addedprompt').forEach(p => p.remove());
        terminalBody.querySelectorAll('.addedheader').forEach(p => p.remove());
        terminalBody.querySelectorAll('.addedalias').forEach(p => p.remove());
        terminalBody.querySelectorAll('.addedmission').forEach(p => p.remove());
        terminalBody.querySelectorAll('.addedprojects').forEach(p => p.remove());
    }
    else if (command.trim() === 'python3 helloworld.py') {
        print("Hello world!")
    } else if (command.trim() === 'cat whoami.txt') {
		terminalBody.insertAdjacentHTML('beforeend', '<h1 class="addedheader">Dutch Ducks Development</h1><p class="addedalias">Aka R0binH00d</p>')
	} else if (command.trim() === 'cat mission.txt') {
		terminalBody.insertAdjacentHTML('beforeend', '<pre class="addedmission">A developer interested in making ad-free open-source websites</pre>')
	} else if (command.trim() === 'cat projects.txt') {
		terminalBody.insertAdjacentHTML('beforeend', '<pre class="addedprojects"><a href="beaconlauncher.r0binh00d.online">beaconlauncher.r0binh00d.online</a>: A launcher for Eaglercraft containing 140+ versions</pre><pre class="addedmission"><a href="beaconlauncher.r0binh00d.online">local-llms-ai.pages.dev</a>: An AI chat site that runs completely in your browser</pre>')
	} else {
		print("Command not found")
	}

    createPromptLine();
}

function createPromptLine() {
    const line = document.createElement('p');
    line.className = 'addedprompt';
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
