import "./globals.css"
import Thread from "@/components/Thread";

function Home() {

  return (

    <div className="p-4">
      <ResuItiran />
    </div>
  );
}
function ResuItiran() {
  //スレッドたちの配列
  const threads = [
    {
      id: 1,
      title: "React便利すぎない？",
      createdAt: "2026/12/07",
      commentCount: 20,
      URL: "/threads/1"
    },
    {
      id: 2,
      title: "おすすめの映画を教えて",
      createdAt: "2026/12/06",
      commentCount: 35,
      URL: "/threads/2"
    }
  ];
  return (
    <div> {threads.map((thread) => (
      <Thread
        key={thread.id}
        title={thread.title}
        createdAt={thread.createdAt}
        commentCount={thread.commentCount}
        URL={thread.URL}
      />
    ))}</div>
  )
}
export default Home;