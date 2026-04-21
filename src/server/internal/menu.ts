import {Hono} from 'hono';
import {context, reddit} from '@devvit/web/server';

export const menu: Hono = new Hono();
menu.post('/post-create', async (c) => {
    const post = await reddit.submitCustomPost({title: context.appSlug});
    c.json({
        showToast: {text: `Post ${post.id} created.`, appearance: "success"},
        navigateTo: post.url,
    }, 200);
});
