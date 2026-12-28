import { getPosts, getPostPaths } from "./getPosts";
import { readPostMetadata, getPostIds } from "./postFiles";

jest.mock("./postFiles", () => ({
    getPostIds: jest.fn(),
    readPostMetadata: jest.fn(),
}));

beforeEach(() => {
    jest.clearAllMocks();
    jest.mocked(getPostIds).mockResolvedValue(["1", "2"]);
    jest.mocked(readPostMetadata).mockImplementation(async (locale, id) => ({
        id,
        tags: [],
        slug: locale === "ru" ? `post-${id}` : id === "2" ? "new-post" : "older-post",
        title: "Post",
        subtitle: "Description",
        image: { src: "/post.jpg", alt: "Preview" },
        videoUrl: "",
        date: id === "2" ? "2026-08-10" : "2026-05-25",
        updated: id === "2" ? "2026-08-10" : "2027-01-01",
    }));
});

it("orders posts by publication date and preserves their metadata", async () => {
    const posts = await getPosts("en");

    expect(getPostIds).toHaveBeenCalledTimes(1);
    expect(posts.map((post) => post.slug)).toEqual(["new-post", "older-post"]);
    expect(posts[1]).toMatchObject({
        updated: "2027-01-01",
        image: { src: "/post.jpg", alt: "Preview" },
    });
    expect(readPostMetadata).toHaveBeenCalledWith("en", "2");
});

it("returns an empty list when there are no published posts", async () => {
    jest.mocked(getPostIds).mockResolvedValue([]);

    expect(await getPosts("en")).toEqual([]);
    expect(readPostMetadata).not.toHaveBeenCalled();
});

it("pairs localized URLs by file ID", async () => {
    const paths = await getPostPaths("en");
    expect(paths["/posts/new-post"]).toEqual({ en: "/posts/new-post", ru: "/posts/post-2" });
});

it("rejects duplicate slugs within a locale", async () => {
    jest.mocked(getPostIds).mockResolvedValue(["1", "3"]);
    await expect(getPosts("en")).rejects.toThrow("Duplicate post slug");
});
