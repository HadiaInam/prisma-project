import { handleGithubSignIn } from "@/lib/actions";
import { IoLogoGithub } from "react-icons/io5";

const page = () => {
  return (
    <div className="w-full flex justify-center">
      <div className="text-black flex flex-col items-center justify-center text-center shadow-sm border border-gray-200 rounded-md w-110 px-6 py-10 mt-40">
        <h1 className="text-lg text-bold uppercase mb-1">Welcome to Vercel Careers!</h1>
        <p className="text-sm mb-8">Sign in to post jobs or apply for opportunities</p>

        <form action={handleGithubSignIn}>
          <button
            type="submit"
            className="border border-gray-400 px-8 py-2 flex gap-3 mb-8 items-center group rounded-md cursor-pointer hover:shadow-sm hover:shadow-blue-700 transition-all duration-500"
          >
            <IoLogoGithub className="text-3xl group-hover:animate-spin transition-all duration-500" /> Continue with Github
          </button>
        </form>
        <p className="text-sm">
          By signing in, you agree to our <span className="text-blue-700">Terms of Service</span> and{" "}
          <span className="text-blue-700">Privacy Policy</span>
        </p>
      </div>
    </div>
  );
};

export default page;