/* Small DOM interaction layer for adventure scenes. Mission state stays in the game save. */
(() => {
  class InteractionEngine {
    constructor(root, options) {
      this.root = root;
      this.options = options;
      this.drag = null;
      this.ghost = null;
      this.suppressClick = false;
      root.addEventListener('click', event => this.onClick(event));
      root.addEventListener('pointerdown', event => this.onPointerDown(event));
      root.addEventListener('pointermove', event => this.onPointerMove(event));
      root.addEventListener('pointerup', event => this.onPointerUp(event));
      root.addEventListener('pointercancel', () => this.cancelDrag());
      root.addEventListener('keydown', event => this.onKeyDown(event));
    }

    state() { return this.options.getState(); }
    closest(event, selector) { return event.target instanceof Element ? event.target.closest(selector) : null; }

    onClick(event) {
      if (this.suppressClick) { this.suppressClick = false; event.preventDefault(); return; }
      const collect = this.closest(event, '[data-interaction-collect]');
      if (collect) { this.options.onCollect(collect.dataset.interactionCollect); return; }
      const inspect = this.closest(event, '[data-interaction-inspect]');
      if (inspect) { this.options.onInspect(inspect.dataset.interactionInspect); return; }
      const item = this.closest(event, '[data-interaction-item]');
      if (item) { this.select(item.dataset.interactionItem); return; }
      const target = this.closest(event, '[data-interaction-target]');
      if (target) this.place(target.dataset.interactionTarget);
    }

    onPointerDown(event) {
      const item = this.closest(event, '[data-interaction-item]');
      if (!item || event.button !== 0) return;
      this.drag = { id: item.dataset.interactionItem, element: item, pointerId: event.pointerId, x: event.clientX, y: event.clientY, moved: false };
      if (event.pointerType === 'touch') event.preventDefault();
      try { item.setPointerCapture(event.pointerId); } catch {}
    }

    onPointerMove(event) {
      if (!this.drag || event.pointerId !== this.drag.pointerId) return;
      const d = this.drag;
      if (!d.moved && Math.hypot(event.clientX - d.x, event.clientY - d.y) < 7) return;
      if (!d.moved) {
        d.moved = true;
        d.element.classList.add('is-dragging');
        this.ghost = d.element.cloneNode(true);
        this.ghost.removeAttribute('id');
        this.ghost.classList.add('drag-preview');
        this.ghost.setAttribute('aria-hidden', 'true');
        document.body.appendChild(this.ghost);
        this.paintTargets(d.id);
      }
      this.ghost.style.left = `${event.clientX}px`;
      this.ghost.style.top = `${event.clientY}px`;
      const under = document.elementFromPoint(event.clientX, event.clientY)?.closest('[data-interaction-target]');
      this.root.querySelectorAll('[data-interaction-target]').forEach(el => el.classList.toggle('is-drop-hover', el === under && this.canPlace(d.id, el.dataset.interactionTarget)));
    }

    onPointerUp(event) {
      if (!this.drag || event.pointerId !== this.drag.pointerId) return;
      const d = this.drag;
      if (d.moved) {
        this.suppressClick = true;
        setTimeout(() => { this.suppressClick = false; }, 400);
        const target = document.elementFromPoint(event.clientX, event.clientY)?.closest('[data-interaction-target]');
        if (target && this.root.contains(target)) this.place(target.dataset.interactionTarget, d.id);
        else this.options.onMessage('The part stays safely in your kit.');
        this.clearDrag();
      } else if (event.pointerType === 'touch') this.select(d.id);
      this.drag = null;
    }

    canPlace(item, target) { return !!this.options.canPlace(item, target, this.state()); }

    paintTargets(item) {
      this.root.querySelectorAll('[data-interaction-target]').forEach(el => {
        const valid = this.canPlace(item, el.dataset.interactionTarget);
        el.classList.toggle('is-valid-target', valid);
        el.classList.toggle('is-invalid-target', !valid);
      });
    }

    select(id) {
      const state = this.state();
      state.selected = state.selected === id ? null : id;
      this.root.querySelectorAll('[data-interaction-item]').forEach(el => {
        const selected = el.dataset.interactionItem === state.selected;
        el.classList.toggle('is-selected', selected);
        el.setAttribute('aria-pressed', String(selected));
      });
      if (state.selected) { this.paintTargets(state.selected); this.options.onSelect(state.selected); }
      else this.clearTargetStates();
    }

    place(target, item = this.state().selected) {
      if (!item) { this.options.onMessage('Choose a part from your kit first.'); return; }
      if (!this.canPlace(item, target)) { this.options.onInvalid(item, target); return; }
      if (this.options.onPlace(item, target)) {
        this.state().selected = null;
        this.clearTargetStates();
      }
    }

    onKeyDown(event) {
      if (event.key === 'Escape' && this.state().selected) {
        event.preventDefault(); this.state().selected = null; this.clearTargetStates();
      }
    }

    clearTargetStates() {
      this.root.querySelectorAll('[data-interaction-target]').forEach(el => el.classList.remove('is-valid-target', 'is-invalid-target', 'is-drop-hover'));
      this.root.querySelectorAll('[data-interaction-item]').forEach(el => { el.classList.remove('is-selected'); el.setAttribute('aria-pressed', 'false'); });
    }

    clearDrag() {
      this.drag?.element.classList.remove('is-dragging');
      this.ghost?.remove(); this.ghost = null;
      this.root.querySelectorAll('[data-interaction-target]').forEach(el => el.classList.remove('is-drop-hover', 'is-valid-target', 'is-invalid-target'));
    }

    cancelDrag() { this.clearDrag(); this.drag = null; }
  }

  window.ShinobiInteractions = Object.freeze({ create: (root, options) => new InteractionEngine(root, options) });
})();
