import { LitElement, html, css } from 'lit';
import { customElement, property } from 'lit/decorators.js';

@customElement('my-input')
export class MyInput extends LitElement {
  static formAssociated = true;

  private _internals: ElementInternals;

  static styles = css`
    input {
      font-size: 1em;
      padding: 0.5em;
      border: 1px solid #ccc;
      border-radius: 4px;

      width: 100%;
      box-sizing: border-box;

      &:focus {
        outline: none;
        border-color: #6200ee;
        box-shadow: 0 0 0 2px rgba(98, 0, 238, 0.2);
      }

      &::placeholder {
        color: #999;
      }
    }
  `;

  constructor() {
    super();
    this._internals = this.attachInternals();
  }

  @property({ type: String }) value = '';
  @property({ type: String }) name = '';
  @property({ type: String }) type: 'text' | 'password' | 'email' | 'number' = 'text';
  @property({ type: String }) placeholder = '';
  @property({ type: Boolean }) required = false;
  @property({ type: Boolean }) disabled = false;
  @property({ type: Number }) minlength: number = 0;
  @property({ type: Number }) maxlength: number = 524288;
  @property({ type: String }) pattern: string = '';
  @property({ type: String }) autocomplete: string = 'off';

  // 2. 값이 바뀔 때마다 폼에 값을 알려줌
  private _handleInput(e: InputEvent) {
    const target = e.target as HTMLInputElement;
    this.value = target.value;
    
    this._internals.setFormValue(this.value);
  }

  render() {
    return html`
      <input 
        .value=${this.value} 
        @input=${this._handleInput}
        .name=${this.name}
        .type=${this.type}
        ?required=${this.required}
        ?disabled=${this.disabled}
        .placeholder=${this.placeholder}
        .minlength=${this.minlength}
        .maxlength=${this.maxlength}
        .pattern=${this.pattern}
        .autocomplete=${this.autocomplete}
      />
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'my-input': MyInput;
  }
}