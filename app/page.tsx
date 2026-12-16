// export default function HomePage() {
//   console.log("Running on the SERVER");

//   return (
//     <main style={{ padding: "2rem" }}>
//       <h1>Hello Students!</h1>
//       <p>I am a Server Component.</p>
//     </main>
//   );
// }

// // Data fetch
// type Post = { id: number; title: string };

// export default async function HomePage() {
//   "use cache"
//   const res = await fetch(
//     "https://dummyjson.com/posts?limit=10"
//   );
//   const data = await res.json();
//   const posts: Post[] = data.posts;

//   return (
//     <main style={{ padding: "2rem" }}>
//       <h1>Latest Posts</h1>
//       <ul>
//         {posts.map((post) => (
//           <li key={post.id}>{post.title}</li>
//         ))}      </ul>    </main>
//   );
// }


// // client
// "use client"
// import { useState } from "react";
 
// export default function Page() {
//   const [n, setN] = useState(0);
//   return <p onClick={() => setN(n + 1)}>{n}</p>;
// }

// create button component
"use cache"

import LikeButton from "./ui/like-button";
 
type Post = { id: number; title: string };
 
export default async function HomePage() {
  const res = await fetch("https://dummyjson.com/posts?limit=5");
  const data = await res.json();
  const posts: Post[] = data.posts;
 
  return (
    <main style={{ padding: "2rem" }}>
      <h1>Latest Posts</h1>
      <ul>
        {posts.map((post) => (
          <li key={post.id}>
            {post.title}
            <LikeButton initialLikes={0} />
          </li>
        ))}
      </ul>    </main>);
}
