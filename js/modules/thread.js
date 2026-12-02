export class Thread {
  #wrap = document.querySelector('.wrap');
  #rail = document.getElementById('rail');
  #secs = [...document.querySelectorAll('.sec')];
  #flow = document.getElementById('flowbar');
  #steps = [...(this.#flow?.querySelectorAll('.step') ?? [])];
  #queued = false;

  init() {
    if (!this.#wrap || !this.#rail) return;
    const request = () => {
      if (this.#queued) return;
      this.#queued = true;
      requestAnimationFrame(() => {
        this.#queued = false;
        this.#update();
      });
    };
    addEventListener('scroll', request, { passive: true });
    addEventListener('resize', request);
    this.#update();
  }

  #update() {
    const focusLine = innerHeight * 0.6;
    const top = this.#wrap.getBoundingClientRect().top;
    const progress = Math.max(0, Math.min(this.#wrap.offsetHeight, focusLine - top));
    this.#rail.style.setProperty('--p', `${progress}px`);

    for (const sec of this.#secs) {
      sec.classList.toggle('on', sec.getBoundingClientRect().top + 112 < focusLine);
    }

    if (this.#flow) {
      const box = this.#flow.getBoundingClientRect();
      const fill = Math.max(0, Math.min(1, (focusLine - box.top + 20) / (box.height + 40)));
      this.#flow.style.setProperty('--f', fill);
      this.#steps.forEach((step, i) => step.classList.toggle('on', fill > (i / 3) * 0.9 + 0.02));
    }
  }
}
