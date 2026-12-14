export type Playlist = {
    id: string; // Youtube IDs are a mix of numbers and letters
    title: string;
    channelName: string;
    videoCount: number;
}

export const samplePlaylists: Playlist[] = [
    {
        id: "1",
        title: "Study Playlist",
        channelName: "Alyssa",
        videoCount: 24,
    },
    {
        id: "2",
        title: "Cooking Recipes",
        channelName: "Alyssa",
        videoCount: 12,
    },
    {
        id: "3",
        title: "Karaoke Favorites",
        channelName: "Alyssa",
        videoCount: 31,
    },
];