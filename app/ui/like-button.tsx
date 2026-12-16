"use client"
import { useState } from "react";

type Props = { initialLikes: number };

export default function LikeButton({
    initialLikes,
}: Props) {
    const [count, setCount] = useState(initialLikes);

    return (
        <button onClick={() => setCount(count + 1)}>
            {count} Likes
        </button>
    );
}
