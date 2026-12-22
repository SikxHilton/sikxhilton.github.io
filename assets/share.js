class JournalShare extends HTMLElement {
  connectedCallback() {
    if (this.childElementCount) return;
    const url = new URL(this.getAttribute('url') || document.querySelector('link[rel=canonical]').href, location.href).href;
    const title = this.getAttribute('headline') || document.querySelector('meta[property="og:title"]').content;
    const u = encodeURIComponent(url), t = encodeURIComponent(title);
    this.setAttribute('role', 'group');
    this.setAttribute('aria-label', 'Share ' + title);
    const label = document.createElement('strong');
    label.textContent = 'Share this post';
    this.append(label);
    for (const [name, href] of [
      ['X', 'https://twitter.com/intent/tweet?text='+t+'&url='+u],
      ['Facebook', 'https://www.facebook.com/sharer/sharer.php?u='+u],
      ['Bluesky', 'https://bsky.app/intent/compose?text='+t+'%20'+u],
      ['LinkedIn', 'https://www.linkedin.com/sharing/share-offsite/?url='+u],
      ['WhatsApp', 'https://wa.me/?text='+t+'%20'+u],
      ['Email', 'mailto:?subject='+t+'&body='+u]
    ]) {
      const a = document.createElement('a');
      a.href = href;
      a.textContent = name;
      if (name !== 'Email') a.target = '_blank';
      a.rel = 'noopener noreferrer';
      this.append(a);
    }
    const button = (name, action) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = name;
      b.onclick = action;
      this.append(b);
    };
    const copy = async () => {
      try {
        await navigator.clipboard.writeText(url);
        status.textContent = 'Link copied';
        setTimeout(() => status.textContent = '', 2400);
      } catch { window.prompt('Copy this post link', url); }
    };
    button('Copy link', copy);
    if (navigator.share) button('More…', async () => {
      try { await navigator.share({title, url}); }
      catch (e) { if (e.name !== 'AbortError') window.prompt('Share this post link', url); }
    });
    const status = document.createElement('span');
    status.setAttribute('role','status');
    this.append(status);
  }
}
customElements.define('journal-share', JournalShare);
