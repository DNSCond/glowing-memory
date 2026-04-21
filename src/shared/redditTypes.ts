// types
export type RedditCommentJson = {
    /**
     * ISOString
     */
    createdAt: string,
    /**
     * user who made the comment.
     */
    author: {
        /**
         * username of the user who made the comment.
         */
        username: string,
        /**
         * userId of the user who made the comment.
         */
        userId: string,
    },
    /**
     * markdown of the comment
     */
    body: string,
    /**
     * upvotes shown of the comment. fuzzed and influenced by downvotes.
     */
    score: number,
    /**
     * A number representing the UTC timestamp in seconds, or 0 if its not approved.
     */
    approvedAtUtc: number | false,
    /**
     * the string of the ThingId of the parent odf the comment.
     */
    parentId: string,
    /**
     * the permalink of the comment.
     */
    permalink: string,
};

export type RedditPostJson = {
    /**
     * ISOString
     */
    createdAt: string,
    /**
     * user who made the post.
     */
    author: {
        /**
         * username of the user who made the post.
         */
        username: string,
        /**
         * userId of the user who made the post.
         */
        userId: string,
    } | null,
    /**
     * markdown of the post
     */
    body: string,
    /**
     * reddit passed HTML of the post.
     */
    bodyHTML: string,
    /**
     * upvotes shown of the post. fuzzed and influenced by downvotes.
     */
    score: number,
    /**
     * A number representing the UTC timestamp in seconds, or 0 if its not approved.
     */
    approvedAtUtc: number | false,
    /**
     * the permalink of the post.
     */
    permalink: string,
    archived: boolean,
    spoiler: boolean,
    nsfw: boolean,
};
