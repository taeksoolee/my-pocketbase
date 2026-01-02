import { LitElement, html, css} from 'lit';
import { customElement, state } from 'lit/decorators.js';

@customElement('counter-view')
export class CounterView extends LitElement {
  static styles = css`
    button {
      font-size: 1.5em;
      padding: 0.5em 1em;
    }
  `;

  @state()
  private _count = 0;
  
  render() { 
    return html`
      <div>
        <my-button @click=${this.increment}>Count is ${this._count}</my-button>
      </div>
    `;
  }

  private increment() {
    console.log('incrementing counter from', this._count, 'to', this._count + 1);
    this._count += 1;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'counter-view': CounterView;
  }
}