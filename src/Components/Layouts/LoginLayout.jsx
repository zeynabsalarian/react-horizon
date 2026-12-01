import React from "react";
import { Link } from "react-router";

const LoginLayout = () => {
  return (
    <div className="grid grid-cols-2 h-dvh font-dm-sans">
      <div className="w-102.5 **:w-full">
        <h1 className="text-title text-4xl">Sign In</h1>
        <p className="text-link text-base">
          Enter your email and password to sign in!
        </p>
        <form action="">
          <div>
            <label htmlFor="email" className=" text-title text-sm">
              Email*
            </label>
            <input
              id="email"
              type="email"
              placeholder="mail@simmmple.com"
              className="h-12.5 border-c-gray-500 border rounded-2xl p-1 "
            />
          </div>
          <div>
            <label htmlFor="password" className=" text-title text-sm">
              Password*
            </label>
            <input
              id="password"
              type="password"
              placeholder="Min. 8 characters"
              className="h-12.5 border-c-gray-500 border rounded-2xl p-1 "
            />
          </div>
          <div className="flex justify-between">
            <div className="flex items-center justify-start">
              <input type="checkbox" className="w-2" />
              <label htmlFor="remember">keep me loged in</label>
            </div>
            <Link to="/"> Forget password?</Link>
          </div>
          <button type="submit">Sign in</button>
          <div>
            not registered yet?
            <Link to="/">Create an account</Link>
          </div>
        </form>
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
