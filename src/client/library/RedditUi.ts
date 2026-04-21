import {RelativeTime} from 'datetime_global/dist/RelativeTimeChecker';

// HTMLFactory
export class RedditComment extends HTMLElement {
    static get observedAttributes(): string[] {
        return ['reddit-id', 'username', 'ismod', 'isop', "created-at"];
    }

    static RedditType = 'Comment';

    constructor() {
        super();
        const div = document.createElement('div'),
            profileImage = document.createElement('div'),
            style = document.createElement('style');
        profileImage.className = 'profile-img';
        div.className = 'container';
        style.textContent = commentStyle;// 'commentHTML'
        const commentDetails = document.createElement('details'),
            commentHTML = Object.assign(document.createElement('slot'), {name: String()}),
            commentDiv = Object.assign(document.createElement('div'), {className: 'commentDiv'});
        commentDetails.append(Object.assign(document.createElement('summary'), {textContent: `${new.target.RedditType} Text`}), commentHTML);
        div.append(profileImage, Object.assign(document.createElement('span'), {className: 'username'}), commentDiv);
        profileImage.append(Object.assign(document.createElement('slot'), {name: 'profile-image'}));
        commentDiv.append(commentDetails);
        commentDetails.open = true;
        this.attachShadow({mode: 'open'}).append(style, div);
    }

    // connectedCallback(): void {}

    attributeChangedCallback(name: string, _oldValue: string | null, _newValue: string | null): void {
        // noinspection FallThroughInSwitchStatementJS
        switch (name) {
            case "isop":
            case "ismod":
            case "created-at":
                this.setUserName(this satisfies setUsernameOptions);
                break;
            case "username":
                this.setUserName(this satisfies setUsernameOptions);
                break;
        }
    }

    set username(value: string | null) {
        if (value === null) {
            this.removeAttribute('username');
        } else this.setAttribute('username', value);
    }

    get username(): string | null {
        return this.getAttribute('username');
    }

    protected setUserName(options?: setUsernameOptions): void {
        const {username, subredditName} = options ?? {}, to = username, statuses = options;
        if (to) this.shadowRoot!.querySelectorAll('.username').forEach(each => {
            let wrapper: HTMLAnchorElement | HTMLSpanElement, formattedUsername: string,
                outer = document.createElement('span');
            if (typeof to === 'string') {
                const isValidUsername = /^[a-z\-_0-9]{3,21}$/i.test(to);
                wrapper = document.createElement(isValidUsername ? 'a' : 'span');
                if (isValidUsername) wrapper.setAttribute('href', `https://www.reddit.com/u/${to}/`);
                formattedUsername = (isValidUsername ? 'u/' : String()) + `${to}`;
            } else {
                wrapper = document.createElement('span');
                formattedUsername = '[Unknown]';
            }
            const states: (HTMLSpanElement | string)[] = Array();
            if (subredditName) {
                if (/^[a-z\-_0-9]{2,21}$/i.test(subredditName)) {
                    const span = document.createElement('span'),
                        a = document.createElement('a');
                    a.setAttribute('href', `https://www.reddit.com/r/${subredditName}/`);
                    a.textContent = `r\x2f${subredditName}`;
                    span.append(`\x20at\x20`, a, `\x20`);
                    states.push(span);
                }
            }
            if (statuses?.isMod) {
                const span = document.createElement('span');
                span.ariaLabel = `${formattedUsername} is speaking as Moderator`;
                span.className = 'comment-green';
                span.textContent = '(MOD)';
                states.push(span);
            } else if (statuses?.isOP) {
                const span = document.createElement('span');
                span.ariaLabel = `${formattedUsername} is the Original Poster`;
                span.className = 'comment-blue';
                span.textContent = '(OP)';
                states.push(span);
            }
            if (states.length) states.unshift('\x20');
            {
                const {createdAt} = this;
                // @ts-expect-error
                if (createdAt !== null && !isNaN(createdAt)) {
                    states.push('\x20', new RelativeTime(createdAt));
                }
            }
            wrapper.append(formattedUsername);
            outer.append(wrapper, ...states);
            each.replaceChildren(outer);
        });
    }

    set isMod(value) {
        setBooleanAttribute(this, 'ismod', value);
    }

    set isOP(value) {
        setBooleanAttribute(this, 'isop', value);
    }

    get isMod(): boolean {
        return this.hasAttribute('ismod');
    }

    get isOP(): boolean {
        return this.hasAttribute('isop');
    }

    get createdAt(): Date | null {
        const date = this.getAttribute('created-at');
        if (date === null) return null;
        return Reflect.construct(Date, [date]);
    }

    set createdAt(value: Date | string | number | null) {
        if (value === null) {
            this.removeAttribute('created-at');
        } else {
            const date = new Date(value);
            if (isNaN(date as unknown as number)) throw RangeError('createdAt MUST be set to a valid date');
            this.setAttribute('created-at', date.toISOString());
        }
    }
}

export function setBooleanAttribute(element: HTMLElement, name: string, value: boolean | null | string): void {
    if (typeof value === 'string') {
        element.setAttribute(name, value);
    } else switch (value) {
        case null:
            element.toggleAttribute(name, false);
            break;
        case false:
        case true:
            element.toggleAttribute(name, Boolean(value));
            break;
        default:
            throw TypeError(name + ' is a boolean attribute. only string, true, false, null allowed');
    }
}

export class RedditPost extends RedditComment {
    static override get observedAttributes(): string[] {
        return super.observedAttributes.concat(['nsfw', 'spoiler', 'subredditname']);
    }

    static override RedditType = 'Post';

    constructor() {
        super();
        const element = Object.assign(document.createElement('ul'), {className: 'tags tagArray'});
        this.shadowRoot!.querySelector('details')!.insertAdjacentElement('beforebegin', element);
    }

    connectedCallback(): void {
        if (this.shadowRoot) {
            const {isNSFW, isSpoiler} = this;
            this.shadowRoot.querySelector('details')!.open = !(isNSFW || isSpoiler);
        }
    }

    protected assignTags(): void {
        const tagArray = [];
        const {isNSFW, isSpoiler} = this;
        if (isNSFW) {
            const span = document.createElement('li');
            span.ariaLabel = `this post is Not Safe For Work`;
            span.className = 'comment-nsfwRed';
            span.textContent = 'NSFW';
            tagArray.push(span);
        }
        if (isNSFW || isSpoiler) {
            tagArray.push('\x20');
        }
        if (isSpoiler) {
            const span = document.createElement('li');
            span.ariaLabel = `this post is a Spoiler`;
            span.textContent = 'Spoiler';
            tagArray.push(span);
        }
        this.shadowRoot!.querySelector('ul.tagArray')!.replaceChildren(...tagArray);
    }

    set subredditName(value: string | null) {
        if (value === null) {
            this.removeAttribute('subredditname');
        } else this.setAttribute('subredditname', value);
    }

    get subredditName(): string | null {
        return this.getAttribute('subredditname');
    }


    set isNSFW(value) {
        setBooleanAttribute(this, 'nsfw', value);
    }

    get isNSFW():boolean {
        return this.hasAttribute('nsfw');
    }

    set isSpoiler(value) {
        setBooleanAttribute(this, 'spoiler', value);
    }

    get isSpoiler(): boolean {
        return this.hasAttribute('spoiler');
    }

    override attributeChangedCallback(name: string, _oldValue: string | null, newValue: string | null): void {
        switch (name) {
            case "nsfw":
            case "spoiler":
                this.assignTags();
                break;
            case "subredditname":
                this.setUserName(this satisfies setUsernameOptions);
                break;
            default:
                super.attributeChangedCallback(name, _oldValue, newValue);
        }
    }
}

const commentStyle = `:host {
    --profile-img-size: 3em;
    font-family: monospace;
}

a:visited, a:link {
    color: blue;
}

a:hover {
    color: orangered;
}

a:active {
    color: black;
}

.container {
    display: grid;
    grid-template-columns: var(--profile-img-size) 1fr;
    grid-template-rows: auto auto;
    border: var(--border, 3px solid gray);
}

details {
    padding: 0.5em 0
}

/* square block */
.profile-img {
    width: var(--profile-img-size);
    height: var(--profile-img-size);
    overflow: hidden;
    background: gray;
}

/* span next to it */
.username {
    align-self: center;
    padding-left: 0.5em;
    padding-right: 0.5em;
}

/* block on new line spanning full width */
.commentDiv {
    border-top: var(--border, 3px solid gray);
    grid-column: 1 / -1; /* spans all columns */
    padding: 0 0.5em;
}

.comment-green, .comment-blue {
    font-weight: bold;
}

.comment-green {
    color: #008a10;
}

.comment-blue {
    color: #115bca;
}

.comment-nsfwRed {
    color: rgb(222, 1, 159);
}

ul.tagArray {
    display: inline;
    list-style: none;
    padding: 0;
    margin: 0;
    li {display: inline;font-size: 1.75em}
}`.replaceAll(/\s+/g, ' ');
customElements.define('reddit-comment', RedditComment);
customElements.define('reddit-post', RedditPost);
type setUsernameOptions = { username: string | null, subredditName?: string | null, isMod?: boolean, isOP?: boolean };
await Promise.all(['reddit-comment', 'reddit-post'].map(elementName => customElements.whenDefined(elementName)));
