const reviews = [
  {
    name: "Sahar Arab",
    username: "Sahar",
    body: "I've never seen anything like this before. It's amazing. I love it.",
    img: "https://avatar.vercel.sh/jack",
  },
  {
    name: "Melika Abbasi",
    username: "@Melika",
    body: "I don't know what to say. I'm speechless. This is amazing.",
    img: "https://avatar.vercel.sh/jill",
  },
  {
    name: "Fatemeh Abbasi",
    username: "@fatemeh",
    body: "I'm at a loss for words. This is amazing. I love it.",
    img: "https://avatar.vercel.sh/john",
  },
  {
    name: "Helia Naderi",
    username: "HElia",
    body: "I don't know what to say. I'm speechless. This is amazing.",
    img: "https://avatar.vercel.sh/jill",
  },
];

const ReviewCard = ({ img, name, username, body }) => {
  return (
    <figure
      className={
        "relative h-full w-64 cursor-pointer overflow-hidden rounded-xl border p-4"
      }
    >
      <div className="flex flex-row items-center gap-2">
        <img className="rounded-full" width="32" height="32" alt="" src={img} />
        <div className="flex flex-col">
          <figcaption className="text-sm font-medium ">{name}</figcaption>
          <p className="text-xs font-medium">{username}</p>
        </div>
      </div>
      <blockquote className="mt-2 text-sm">{body}</blockquote>
    </figure>
  );
};

function UserOpinion() {
  return (
    <section
      className="relative w-full "
      style={{
        background:
          "linear-gradient(45deg, hsla(347, 89%, 61%, 1) 0%, hsla(242, 42%, 30%, 1) 50%)",
      }}
    >
      <div className="max-w-screen-xl w-full mx-auto flex flex-col gap-5 text-slate-100 tracking-tight p-10 py-14">
        <h2 className="text-4xl font-bold">What Our Users Say?</h2>
        <p>See what our customers have to say about us.</p>
        <div className="flex items-center gap-5 pt-10 flex-wrap justify-evenly">
          {reviews.map((review) => (
            <ReviewCard key={review.username} {...review} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default UserOpinion;
