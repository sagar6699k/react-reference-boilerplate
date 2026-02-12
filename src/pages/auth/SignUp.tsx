const SignUp = () => {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="w-full max-w-md p-8 bg-white dark:bg-gray-900 rounded-2xl shadow-xl space-y-6">
        <h2 className="text-3xl font-bold text-center">Create Account</h2>

        <input placeholder="Name" className="w-full p-3 border rounded-lg" />
        <input placeholder="Email" className="w-full p-3 border rounded-lg" />
        <input
          placeholder="Password"
          type="password"
          className="w-full p-3 border rounded-lg"
        />

        <button className="w-full py-3 bg-indigo-600 text-white rounded-lg">
          Sign Up
        </button>
      </div>
    </div>
  );
};

export default SignUp;
