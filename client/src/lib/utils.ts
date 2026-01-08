export function getImageUrl(path: string | undefined): string {
    if (!path) return '/placeholder.jpg'; // You might want a local placeholder
    if (path.startsWith('http') || path.startsWith('https')) {
        return path;
    }
    return `${process.env.NEXT_PUBLIC_API_URL}${path}`;
}
