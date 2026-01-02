import { LitElement, html, css} from 'lit';
import { customElement, property } from 'lit/decorators.js';

@customElement('my-button')
export class MyButton extends LitElement {
  static formAssociated = true;

  private _internals: ElementInternals;

  constructor() {
    super();
    this._internals = this.attachInternals();
  }

  private _handleClick() {
    if (this.type === 'submit') {
      // 3. 내부 버튼 클릭 시 부모 폼에 전송 요청
      this._internals.form?.requestSubmit();
    } else if (this.type === 'reset') {
      this._internals.form?.reset();
    }
  }

  static styles = css`
    button {
      font-size: 1em;
      padding: 0.5em 1em;
      cursor: pointer;

      background-color: #6200ee;
      color: white;
      border: none;
      border-radius: 4px;
      transition: background-color 0.3s;

      &:hover {
        background-color: #3700b3;
      }

      &:active {
        background-color: #03dac5;
      }
    }
  `;

  @property({ type: String }) type: "button" | "submit" | "reset" | "menu" = 'button';
  
  render() { 
    return html`
      <button type=${this.type} @click=${this._handleClick}>
        <slot></slot>
      </button>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'my-button': MyButton;
  }
}
