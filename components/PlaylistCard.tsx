import type { Playlist } from "@/lib/types";

export default function PlaylistCard({ playlist }: { playlist : Playlist }) {
    return (
        <div className="w-full rounded-lg border border-zinc-200 p-4 dark:border-zinc-800">
            <h2 className="text-lg font-semibold">{playlist.title}</h2>
            <p>{playlist.channelName}</p>
            <p>{playlist.videoCount} videos</p>
        </div>
    );
}