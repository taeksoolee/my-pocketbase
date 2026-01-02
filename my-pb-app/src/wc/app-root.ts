import { html, LitElement } from 'lit';
import { customElement, state } from 'lit/decorators.js';
import { Router } from '@lit-labs/router';

import './ui';

import './views/counter-view';
import './views/posts-view';

@customElement('app-root')
export class AppRoot extends LitElement {
  @state()
  private _message: string = 'Hello, PocketBase with Vite and TypeScript!';

  private _router = new Router(this, [
    { path: '/', render: () => html`<h1>${this._message}</h1>` },
    { path: '/count', render: () => html`<counter-view></counter-view>` },
    { path: '/posts', render: (params) => {
      console.log('posts route params:', params);

      return html`<posts-view></posts-view>`;
     }},
  ]);

  render() {
    return html`
      <div>
        <nav>
          <a href="/">Home</a>
          <a href="/count">Count</a>
          <a href="/posts">Posts</a>
        </nav>
        
        <main>
          ${this._router.outlet()}
        </main>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'app-root': AppRoot;
  }
}