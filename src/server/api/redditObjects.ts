import {Hono} from 'hono';
import {context, reddit} from '@devvit/web/server';
import type {RedditPostJson} from "../../shared/redditTypes.ts";

export const redditObjects: Hono = new Hono;

redditObjects.get('/post', async (c) => {
    const thingId = c.req.query('thingid'), {subredditName} = context;
    try {
        if (thingId) {
            // @ts-expect-error
            const post = await reddit.getPostById(thingId);
            const redditPost: RedditPostJson = {
                approvedAtUtc: post.approvedAtUtc === 0 ? false : post.approvedAtUtc,
                author: post.authorId && post.authorName ? {userId: post.authorId, username: post.authorName} : null,
                body: post.body || '',
                bodyHTML: post.bodyHtml || '',
                createdAt: post.createdAt.toISOString(),
                permalink: new URL(post.permalink, 'https://www.reddit.com/').toString(),
                archived: post.archived,
                spoiler: post.spoiler,
                score: post.score,
                nsfw: post.nsfw,
            };
            c.json(redditPost, 400);

        } else {
            const postIds = (await reddit.getNewPosts({subredditName, limit: 50}).all()).map(object => object.id);
            c.json({postIds}, 200);
        }
    } catch (error) {
        c.json({error: String(error)}, 500);
    }
});
