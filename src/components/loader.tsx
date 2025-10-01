const Loader = () => {
  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-4">
      <div className="bg-gray-900 rounded-xl p-8 text-center border border-gray-800">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-wallet-bag-teal mx-auto mb-4"></div>
        <img
          src="/wallet-bag.png"
          alt="Wallet Bag Logo"
          className="w-16 h-16 mx-auto mb-4"
        />
        <h1 className="text-2xl font-bold text-white">Wallet Bag</h1>
        <p className="text-gray-300">Loading...</p>
      </div>
    </div>
  );
};

export default Loader;
