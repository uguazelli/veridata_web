const reduced = matchMedia('(prefers-reduced-motion: reduce)');

function setupFlow(figure) {
    const caption = figure.querySelector('figcaption');
    const steps = [...caption.querySelectorAll('li')];
    const labels = [...figure.querySelectorAll('.flow-label')];
    const nodes = figure.querySelectorAll('[data-node]');
    const controls = document.createElement('div');
    controls.className = 'flow-controls';
    const toggle = document.createElement('button');
    let stage = 0;
    let playing = !reduced.matches;
    let visible = false;
    let ended = false;
    let animation;

    const buttons = steps.map((step, i) => {
        const button = document.createElement('button');
        button.textContent = i + 1;
        button.setAttribute('aria-label', (i + 1) + ' · ' + labels[i].textContent);
        button.onclick = () => {
            playing = false;
            show(i);
        };
        controls.append(button);
        return button;
    });
    controls.append(toggle);
    caption.querySelector('ol').setAttribute('aria-live', 'polite');
    caption.prepend(controls);
    figure.classList.add('enhanced');

    function sync() {
        toggle.textContent = playing ? caption.dataset.pause :
            ended ? caption.dataset.replay : caption.dataset.play;
        if (playing && visible && !document.hidden) animation.play();
        else animation.pause();
    }

    function show(index) {
        if (animation) {
            animation.onfinish = null;
            animation.cancel();
        }
        stage = index;
        ended = false;
        steps.forEach((step, i) => {
            step.hidden = i !== index;
            buttons[i].setAttribute('aria-pressed', String(i === index));
            nodes[i].classList.toggle('lit', i === index);
            labels[i].classList.toggle('lit', i === index);
        });
        const signal = figure.querySelector('[data-route="' + stage + '"] .signal');
        const frames = signal && !reduced.matches ? [
            { strokeDashoffset: '12' },
            { strokeDashoffset: '-100', offset: .4 },
            { strokeDashoffset: '-100' }
        ] : reduced.matches ? [] : [
            { opacity: .55 }, { opacity: 1, offset: .15 }, { opacity: 1 }
        ];
        animation = (signal || nodes[stage]).animate(frames, {duration: 5200, fill: 'both'});
        animation.onfinish = () => {
            if (stage + 1 < steps.length) show(stage + 1);
            else {
                playing = false;
                ended = true;
                toggle.textContent = caption.dataset.replay;
            }
        };
        sync();
    }

    toggle.onclick = () => {
        playing = !playing;
        if (ended) show(0);
        else sync();
    };
    show(0);
    new IntersectionObserver(([entry]) => {
        visible = entry.intersectionRatio >= 0.25;
        if (!ended) sync();
    }, {threshold: 0.25}).observe(figure);
    document.addEventListener('visibilitychange', () => { if (!ended) sync(); });
    reduced.addEventListener('change', () => {
        playing = false;
        show(stage);
    });
}

document.querySelectorAll('.flow').forEach(setupFlow);
