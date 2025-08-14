import { login } from "../../../../lib/auth";


export default function SignInPage() {
    async function handleSignIn() {
        "use server";
        await login();
    }

    return(
        <div className="min-h-[calc(100vh-10rem)] flex items-center justify-center">
            <div className="max-w-md w-full space-y-8 bg-white p-8 rounded-xl shadow-lg mx-4">
                <div className="text-center">
                    <h2 className="text-3xl font-bold text-gray-900 mb-2">Welcome to the JobBoard</h2>
                    <p className="text-gray-600">Sign in to post jobs or apply for opportunities</p>
                </div>

                <form className="mt-8" action={handleSignIn}>
                    <button  className="w-full flex items-center justify-center gap-3 px-4 py-3 border border-gray-300 rounded-lg text-gray-700 bg-white hover:bg-gray-50">
                        <svg
                        role="img"
                        viewBox="0 0 24 24"
                        fill={'currentColor'}
                        className={`w-6 h-6`}
                        xmlns="http://www.w3.org/2000/svg"
                        aria-label="GitHub"
                        >
                        <title>GitHub</title>
                        <path d="M12 0C5.37 0 0 5.37 0 12a12 12 0 008.205 11.387c.6.111.82-.261.82-.58 0-.287-.011-1.047-.017-2.054-3.338.726-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.757-1.333-1.757-1.09-.745.083-.73.083-.73 1.205.084 1.84 1.237 1.84 1.237 1.07 1.833 2.807 1.303 3.492.996.108-.775.418-1.303.76-1.603-2.665-.303-5.466-1.333-5.466-5.931 0-1.31.468-2.38 1.235-3.221-.124-.303-.535-1.523.117-3.176 0 0 1.008-.322 3.3 1.23a11.5 11.5 0 013.003-.404c1.019.005 2.046.138 3.003.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.873.118 3.176.77.841 1.233 1.911 1.233 3.221 0 4.609-2.804 5.625-5.476 5.921.43.372.814 1.102.814 2.222 0 1.606-.015 2.899-.015 3.293 0 .321.216.697.825.579A12.004 12.004 0 0024 12c0-6.63-5.37-12-12-12z"/>
                        </svg>
                        <span className="text-base font-medium"> Continue with Github</span>
                    </button>
                </form>

                <div className="mt-6 text-center text-sm text-gray-500">
                    By signing in? you agree to opportunities{" "}
                    <a href="#" className="text-indigo-600 hover:text-indigo-500">Term of Service</a>{" "}
                    and{" "}
                    <a href="#" className="text-indigo-600 hover:text-indigo-500">
                        Privacy  Policy
                    </a>
                </div>
            </div>
        </div>
    )
}