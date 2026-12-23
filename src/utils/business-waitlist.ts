import { BASE_URL } from '@utils/helpers';

const ENDPOINT = `${BASE_URL.waitlist}/waitlist/v1/waitlist/business`;

/**
 * Sends the Solid Business waitlist form (/business) to the waitlist service.
 *
 * On Webflow hosting, webflow.js posts this form to Webflow's own form
 * backend, which ends with the subscription. Off Webflow (the Astro site has
 * no `data-wf-domain` on <html>) this takes the submit over before webflow.js
 * sees it, and shows Webflow's own success and error blocks the same way.
 */
export function initBusinessWaitlist() {
  if (document.documentElement.hasAttribute('data-wf-domain')) return;
  const form = document.querySelector<HTMLFormElement>('form[data-name="Business waitlist"]');
  if (!form) return;

  // Hidden from people; bots that fill every input fill it and are dropped.
  const trap = document.createElement('input');
  Object.assign(trap, { type: 'text', name: 'website', tabIndex: -1, autocomplete: 'off' });
  trap.setAttribute('aria-hidden', 'true');
  trap.style.cssText = 'position:absolute;left:-10000px;width:1px;height:1px;opacity:0';
  form.appendChild(trap);

  const wrapper = form.parentElement;
  const done = wrapper?.querySelector<HTMLElement>('.w-form-done');
  const fail = wrapper?.querySelector<HTMLElement>('.w-form-fail');
  const button = form.querySelector<HTMLInputElement>('input[type="submit"]');

  // Capture on document runs before webflow.js's own submit handler.
  document.addEventListener(
    'submit',
    async (event) => {
      if (event.target !== form) return;
      event.preventDefault();
      event.stopImmediatePropagation();

      const data = new FormData(form);
      const field = (name: string) => String(data.get(name) ?? '');
      const label = button?.value;
      if (button) {
        button.value = button.dataset.wait || label || '';
        button.disabled = true;
      }
      if (fail) fail.style.display = 'none';

      try {
        const response = await fetch(ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            email: field('email'),
            company: field('company'),
            country: field('country'),
            team: field('team'),
            website: field('website'),
            page: window.location.pathname,
          }),
        });
        if (!response.ok) throw new Error(`Business waitlist: ${response.status}`);
        form.style.display = 'none';
        if (done) done.style.display = 'block';
      } catch (error) {
        console.error(error);
        if (fail) fail.style.display = 'block';
      } finally {
        if (button) {
          button.value = label || '';
          button.disabled = false;
        }
      }
    },
    true
  );
}
