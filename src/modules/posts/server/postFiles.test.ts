import { LOCALES } from "../../../i18n/types";
import { getPosts } from "./getPosts";
import { getPostIds } from "./postFiles";

it.each(LOCALES)("reads the metadata of every %s article without compiling MDX", async (locale) => {
    const posts = await getPosts(locale);
    expect(posts.map((post) => post.id).sort()).toEqual((await getPostIds(locale)).sort());
    for (const post of posts) {
        expect(post.id).toMatch(/^[1-9]\d*$/);
        expect(post.slug).toMatch(/^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/);
        expect(post.title).toBeTruthy();
    }
});
it("ignores unsupported locales", async () => {
    expect(await getPosts("unknown")).toEqual([]);
});
