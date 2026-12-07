import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { toast } from "sonner";
import { fetchUsers } from "../../services/auth.service";

const LoginLayout = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const navigate = useNavigate();

  const loginUser = async (event) => {
    setIsSubmitting(true);
    event.preventDefault();
    const users = await fetchUsers();
    const trustUser = await users.find(
      (user) => user.email === email && user.username === password,
    );

    if (trustUser) {
      toast.success("login is  successfully...");
      localStorage.setItem("userToken", `UserTokenIs${trustUser.email}`);
      setTimeout(() => {
        navigate("/");
      }, 1000);
    } else {
      toast.error("login is  failed!!!.");
      navigate("/login");
    }

    setIsSubmitting(false);
  };

  return (
    <div className="grid grid-cols-2 h-dvh font-dm-sans">
      <div className="flex flex-col justify-center items-center ">
        <div className="w-102.5 space-y-6 **:w-full ">
          <h1 className="text-title text-4xl">Sign In</h1>
          <p className="text-link text-base">
            Enter your email and password to sign in!
          </p>
          <form action="" className="space-y-6" onSubmit={loginUser}>
            <div>
              <label
                htmlFor="email"
                className=" inline-block text-title text-sm mb-3"
              >
                Email*
              </label>
              <input
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                id="email"
                type="email"
                placeholder="mail@simmmple.com"
                className="h-12.5 border-c-gray-500 border rounded-2xl p-1 "
              />
            </div>
            <div>
              <label
                htmlFor="password"
                className=" inline-block text-title text-sm mb-3"
              >
                Password*
              </label>
              <input
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                id="password"
                type="password"
                placeholder="Min. 8 characters"
                className="h-12.5 border-c-gray-500 border rounded-2xl p-1 "
              />
            </div>
            <div className="flex justify-between">
              <div className="flex items-center justify-start gap-1">
                <input type="checkbox" id="remember" className="w-4.5!" />
                <label htmlFor="remember">keep me loged in</label>
              </div>
              <Link to="/" className="text-active text-sm text-right">
                {" "}
                Forget password?
              </Link>
            </div>
            <button
              type="submit"
              className={`bg-active text-white rounded-2xl h-13.5  ${isSubmitting ? "opacity-40" : ""}`}
            >
              {isSubmitting ? "Submitting" : "Sign in"}
            </button>
            <div className="text-sm tracking-tight">
              not registered yet?
              <Link to="/" className="text-active font-bold capitalize pl-1">
                Create an account
              </Link>
            </div>
          </form>
        </div>
      </div>
      <div className="h-full relative rounded-bl-[200px] overflow-hidden">
        <img
          src="/src/assets/images/login.png"
          alt="login-img"
          className="absolute w-full h-full object-cover -z-1"
        />
        <div className="h-full flex justify-center items-center flex-col gap-25">
          <img
            src="/src/assets/images/horizon-logo.png"
            alt="logo"
            className="h-52.75"
          />
          <div className="w-117.75 h-33.5  flex flex-col justify-center items-center border-2  border-white/20 rounded-3xl font-jakarta text-white">
            <p className="text-lg">Learn more about Horizon UI on</p>
            <a href="#" className="text-3xl font-bold">
              horizon-ui.com
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginLayout;
