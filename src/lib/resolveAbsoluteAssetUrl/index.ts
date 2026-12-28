export function resolveAbsoluteAssetUrl(baseUrl: string, assetPath: string) {
    if (assetPath.startsWith("http")) return assetPath;

    const normalizedPath = assetPath.startsWith("/") ? assetPath : `/${assetPath}`;
    return `${baseUrl}${normalizedPath}`;
}
