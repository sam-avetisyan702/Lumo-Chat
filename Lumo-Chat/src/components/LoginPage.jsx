import { auth, googleProvider } from "../Firebbase";
import { signInWithPopup } from "firebase/auth";

export default function LoginPage() {
  const login = () => {
    signInWithPopup(auth, googleProvider);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4 bg-[url('./background.png')] bg-cover bg-center">
      <div
        className="max-w-[400px]
                  w-full
                  rounded-3xl
                  p-8
                  flex flex-col
                  items-center
                  text-center

                  bg-white/10
                  backdrop-blur-xl
                  border border-white/20
                  shadow-[0_8px_32px_rgba(0,0,0,0.37)]"
      >
        <div className="mb-6">
          <img
            src="./lumo-chat.png"
            alt="Lumo Chat Logo"
            className="w-24 h-24 rounded-[25px] object-cover shadow-lg border-4 border-purple-100"
          />
        </div>

        <h1 className="text-3xl font-black text-gray-900 mb-2 tracking-tight">
          Lumo <span className="text-purple-400">Chat</span>
        </h1>
        <p className="text-gray-500 mb-8 text-sm leading-relaxed">
          Բարի գալուստ: Մուտք գործելու՝ համար օգտագործեք ձեր Google հաշիվը:
        </p>
        <button
          onClick={login}
          className="w-full
                    flex
                    items-center
                    justify-center
                    gap-3

                    py-4
                    rounded-2xl

                    bg-white/90
                    backdrop-blur-md

                    text-gray-700
                    font-semibold

                    shadow-lg
                    border border-white/40

                    transition-all duration-300
                    hover:scale-[1.02]
                    hover:bg-white
                    active:scale-95"
        >
          <svg
            className="w-6 h-6 group-hover:scale-110 transition-transform"
            viewBox="0 0 48 48"
          >
            <path
              fill="#EA4335"
              d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
            />
            <path
              fill="#4285F4"
              d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
            />
            <path
              fill="#FBBC05"
              d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24s.92 7.54 2.56 10.78l7.97-6.19z"
            />
            <path
              fill="#34A853"
              d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
            />
          </svg>
          Login with Google
        </button>
      </div>
    </div>
  );
}
