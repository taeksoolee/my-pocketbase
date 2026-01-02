import { html, LitElement, css } from 'lit';
import { customElement, state } from 'lit/decorators.js';
import { repeat } from 'lit/directives/repeat.js';
import { pb } from '../../pb';
import { PostsResponse } from '../../pocketbase-types';

@customElement('create-post-form')
export class CreatePostForm extends LitElement {
  static styles = css`
    form {
      display: flex;
      flex-direction: column;
      gap: 0.5em;
      margin-bottom: 2em;
    }
    input, textarea {
      font-size: 1em;
      padding: 0.5em;
      border: 1px solid #ccc;
      border-radius: 4px;
    }
  `;

  @state() private _title: string = '';
  @state() private _content: string = '';

  private async _handleSubmit(e: Event) {
    e.preventDefault();
    try {
      await pb.collection('posts').create({
        title: this._title,
        content: this._content,
      });
      this._title = '';
      this._content = '';
      this.dispatchEvent(new CustomEvent('post-created'));
    } catch (err) {
      console.error('저장 실패:', err);
      alert('저장 실패! 어드민에서 API Rules가 풀어져 있는지 확인하세요.');
    }
  }

  render() {
    return html`
      <form @submit=${this._handleSubmit}>
        <my-input type="text" .value=${this._title} @input=${(e: Event) => this._title = (e.target as HTMLInputElement).value} placeholder="제목을 입력하세요" required></my-input>
        <my-textarea .value=${this._content} @input=${(e: Event) => this._content = (e.target as HTMLTextAreaElement).value} placeholder="내용을 입력하세요"></my-textarea>
        <my-button type="submit">글쓰기</my-button>
      </form>
    `;
  }
}



@customElement('posts-list')
export class PostsList extends LitElement {

  static styles = css`
    div {
      display: grid;
      grid-template-columns: 1fr 1fr 1fr 1fr;
      gap: 1em;
    }
    article {
      border: 1px solid #ccc;
      padding: 1em;
      margin-bottom: 1em;
    }
    h2 {
      margin: 0 0 0.5em 0;
    }
    small {
      color: #666;
    }
  `;
  

  @state()
  private _posts: PostsResponse<unknown>[] = [];

  async fetchPosts() {
    try {
      const records = await pb.collection('posts').getFullList({
        sort: '-created',
      });
      this._posts = records;
    } catch (err) {
      console.error('가져오기 실패:', err);
    }
  }

  connectedCallback() {
    super.connectedCallback();
    this.fetchPosts();
  }
  
  render() {
    return html`
      <div>
        ${this._posts.length === 0
          ? html`<p>작성된 글이 없습니다.</p>`
          : repeat(this._posts, (post) => post.id, (post) => html`
              <article>
                <h2>${post.title}</h2>
                <p>${post.content}</p>
                <small>작성일: ${new Date(post.created).toLocaleString()}</small>
              </article>
            `)
        }
      </div>
    `;
  }
}


@customElement('posts-view')
export class PostsView extends LitElement {
  static styles = css`
    div {
      max-width: 600px;
      margin: 0 auto;
      padding: 1em;
    }
    hr {
      margin: 2em 0;
    }
  `;

  private _rerender() {
    const postsList = this.renderRoot.querySelector<PostsList>('posts-list');
    postsList?.fetchPosts();
  }

  render() {
    return html`
      <div>
        <create-post-form @post-created=${this._rerender}></create-post-form>

        <hr />
        
        <posts-list></posts-list>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'posts-view': PostsView;
    'posts-list': PostsList;
    'create-post-form': CreatePostForm;
  }
}