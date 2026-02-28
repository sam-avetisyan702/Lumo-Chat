import { auth } from "../Firebbase";
import { signOut } from "firebase/auth";

export default function ChatRoom({
  user,
  messages,
  sendMessage,
  newMessage,
  setNewMessage,
}) {
  return (
    <div className="bg-[url('./background.png')] bg-cover bg-center bg-no-relative p-4 w-[100%] h-[100vh] flex justify-center">
      <div
        className="p-5
                  max-w-[500px]
                  mx-auto
                  h-[550px]
                  rounded-3xl
                  flex
                  flex-col

                  bg-white/10
                  backdrop-blur-2xl
                  border border-white/20
                  shadow-[0_8px_40px_rgba(0,0,0,0.35)]

                  relative
                  overflow-hidden"
      >
        <header
          className="flex
                    justify-between
                    items-center
                    mb-4
                    p-3
                    rounded-2xl

                    bg-white/20
                    backdrop-blur-xl
                    border border-white/20
"
        >
          <h1
            className="text-2xl font-bold text-white tracking-tight"
          >
            Lumo Chat
          </h1>
          <button
            onClick={() => signOut(auth)}
            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition-colors text-sm font-medium"
          >
            Log Out
          </button>
        </header>

        <p className="mb-4 text-white text-sm">
          Մուտք է գործել:{" "}
          <span className="font-bold text-white">{user.displayName}</span>
        </p>

        <div className="h-[450px] overflow-y-auto bg-[#1a1a1a] p-4 rounded-2xl shadow-xl flex flex-col gap-3 border border-gray-800">
          {messages.map((msg) => {
            const isMine = msg.uid === user.uid;
            return (
              <div
                key={msg.id}
                className={`flex flex-col ${isMine ? "items-end" : "items-start"}`}
              >
                <div
                  className={`max-w-[85%] p-3 rounded-2xl text-white shadow-sm ${
                    isMine
                      ? "bg-blue-600 rounded-tr-none"
                      : "bg-gray-700 rounded-tl-none"
                  }`}
                >
                  {!isMine && (
                    <span className="text-[10px] block opacity-60 mb-1 font-medium">
                      {msg.displayName}
                    </span>
                  )}
                  <p className="break-words leading-relaxed text-sm">
                    {msg.text}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <form onSubmit={sendMessage} className="mt-4 flex gap-2">
          <input
            className="flex-1 p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white shadow-sm transition-all"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            placeholder="Գրեք հաղորդագրություն..."
          />
          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-xl font-bold transition-all active:scale-95 shadow-lg"
          >
            Send
          </button>
        </form>
      </div>
    </div>
  );
}
