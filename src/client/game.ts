import {RedditPost} from './library/RedditUi.ts';
import type {RedditPostJson} from "../shared/redditTypes.ts";
import {attachNavigateToAchorTag} from "./library/attachNavigateToAchorTag.ts";

const playground = document.getElementById('playground')!, aborters: AbortController[] = [];
let debounce = false;

async function refresh() {
    if (!debounce) return;
    debounce = false;
    aborters.forEach(aborter => aborter.abort());
    aborters.length = 0;
    const posts = await fetch('/api/reddit/post').then(resp => {
        // i like to throw the error myself. and not have fetch automarically throw it for me.
        let promisedJson = resp.json();
        if (!resp.ok) promisedJson = promisedJson.then(throwValue);
        return promisedJson;
    });
    for (const postId of posts) {
        const jsoned: RedditPostJson = await fetch(`/api/reddit/post?thingid=${postId}`).then(resp => {
            // i like to throw the error myself. and not have fetch automatically throw it for me.
            let promisedJson = resp.json();
            if (!resp.ok) promisedJson = promisedJson.then(throwValue);
            return promisedJson;
        }), post = new RedditPost, redditHTML = document.createElement('div');
        post.username = jsoned.author?.username ?? null;
        post.isSpoiler = jsoned.spoiler;
        post.isNSFW = jsoned.nsfw;
        redditHTML.className = 'redditHTML';
        redditHTML.innerHTML = jsoned.bodyHTML;
        redditHTML.querySelectorAll('a').forEach(each => {
            const {abortController} = attachNavigateToAchorTag(each);
            aborters.push(abortController);
        });
        playground.append(post);
    }
    debounce = true;
}

await refresh();

function throwValue(value: any): never {
    throw value;
}