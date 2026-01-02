import { LitElement, html, css } from 'lit';
import { customElement, property } from 'lit/decorators.js';

@customElement('my-textarea')
export class MyTextarea extends LitElement {
  static formAssociated = true;

  private _internals: ElementInternals;

  static styles = css`
    textarea {
      font-size: 1em;
      padding: 0.5em;
      border: 1px solid #ccc;
      border-radius: 4px;

      width: 100%;
      box-sizing: border-box;
      font-family: inherit; /* textarea는 기본 폰트가 다르므로 상속 필요 */
      resize: vertical;    /* 사용자가 세로로만 크기 조절 가능하게 설정 */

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
  @property({ type: String }) placeholder = '';
  @property({ type: Boolean }) required = false;
  @property({ type: Boolean }) disabled = false;
  
  // textarea 전용 속성 추가
  @property({ type: Number }) rows = 3;
  @property({ type: Number }) cols = 20;

  private _handleInput(e: InputEvent) {
    const target = e.target as HTMLTextAreaElement;
    this.value = target.value;
    
    // 폼 내부 값 업데이트
    this._internals.setFormValue(this.value);
  }

  render() {
    return html`
      <textarea
        .value=${this.value}
        @input=${this._handleInput}
        .name=${this.name}
        .placeholder=${this.placeholder}
        .rows=${this.rows}
        .cols=${this.cols}
        ?required=${this.required}
        ?disabled=${this.disabled}
      ></textarea>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'my-textarea': MyTextarea;
  }
}