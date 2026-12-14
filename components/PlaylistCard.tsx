import type { Playlist } from "@/lib/types";

export default function PlaylistCard({ playlist }: { playlist : Playlist }) {
    return (
        <div>
            <h2>{playlist.title}</h2>
            <p>{playlist.channelName}</p>
            <p>{playlist.videoCount} videos</p>
        </div>
    );
}