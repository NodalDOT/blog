import { LOCALES } from "../../../i18n/types";
import { getPosts } from "./getPosts";
import { getPostSlugs } from "./postFiles";

it.each(LOCALES)("reads the metadata of every %s article without compiling MDX", async (locale) => {
    const posts = await getPosts(locale);
    expect(posts.map((post) => post.id).sort()).toEqual((await getPostSlugs(locale)).sort());
    for (const post of posts) expect(post.title).toBeTruthy();
});
it("ignores unsupported locales", async () => {
    expect(await getPosts("unknown")).toEqual([]);
});
