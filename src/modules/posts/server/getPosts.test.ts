import { getPosts } from "./getPosts";
import { readPostMetadata, getPostSlugs } from "./postFiles";

jest.mock("./postFiles", () => ({
    getPostSlugs: jest.fn(),
    readPostMetadata: jest.fn(),
}));

beforeEach(() => {
    jest.clearAllMocks();
    jest.mocked(getPostSlugs).mockResolvedValue(["9", "1"]);
    jest.mocked(readPostMetadata).mockImplementation(async (_locale, slug) => ({
        id: slug,
        title: "Post",
        subtitle: "Description",
        image: { src: "/post.jpg", alt: "Preview" },
        videoUrl: "",
        date: slug === "1" ? "2026-08-10" : "2026-05-25",
        updated: slug === "1" ? "2026-08-10" : "2027-01-01",
    }));
});

it("orders posts by publication date and preserves their metadata", async () => {
    const posts = await getPosts("en");

    expect(getPostSlugs).toHaveBeenCalledTimes(1);
    expect(posts.map((post) => post.id)).toEqual(["1", "9"]);
    expect(posts[1]).toMatchObject({
        updated: "2027-01-01",
        image: { src: "/post.jpg", alt: "Preview" },
    });
    expect(readPostMetadata).toHaveBeenCalledWith("en", "1");
});

it("returns an empty list when there are no published posts", async () => {
    jest.mocked(getPostSlugs).mockResolvedValue([]);

    expect(await getPosts("en")).toEqual([]);
    expect(readPostMetadata).not.toHaveBeenCalled();
});
