import toast from 'react-hot-toast';

export default function CharacterCard({ user, users, setUsers }) {
  const avatarUrl = `https://i.pravatar.cc/150?img=${user?.id || 1}`;

  function handleSave() {
    if (user?.isSave) {
      const updatedUsers = users.map((u) => {
        if (u.id === user.id) {
          return { ...u, isSave: false };
        } else {
          return u;
        }
      });

      setUsers(updatedUsers);
      toast.error(`${user.name} removed from saved list`);
    } else {
      const updatedUsers = users.map((u) => {
        if (u.id === user.id) {
          return { ...u, isSave: true };
        } else {
          return u;
        }
      });

      setUsers(updatedUsers);
      toast.success(`${user.name} saved!`);
    }
  }

  return (
    <div className="w-[320px] bg-white border border-gray-200 p-4 font-sans text-sm text-gray-900">
      <div className="flex items-center gap-4 pb-4 border-b border-gray-200">
        <img
          src={avatarUrl}
          alt={user?.name || 'User Avatar'}
          className="w-16 h-16 object-cover bg-gray-100 flex-shrink-0"
        />
        <div className="min-w-0">
          <h2 className="font-semibold text-base truncate">{user?.name}</h2>
          <p className="text-gray-500 text-xs">@{user?.username} • ID: #{user?.id}</p>
        </div>
      </div>

      <div className="py-4 space-y-2 text-xs">
        <div>
          <span className="text-gray-500 block text-[10px] uppercase font-bold tracking-wider">Email</span>
          <p className="truncate">{user?.email}</p>
        </div>

        <div>
          <span className="text-gray-500 block text-[10px] uppercase font-bold tracking-wider">Phone</span>
          <p>{user?.phone}</p>
        </div>

        <div>
          <span className="text-gray-500 block text-[10px] uppercase font-bold tracking-wider">Address</span>
          <p>{user?.address?.city}, {user?.address?.street}</p>
        </div>

        <div>
          <span className="text-gray-500 block text-[10px] uppercase font-bold tracking-wider">Company</span>
          <p>{user?.company?.name}</p>
        </div>
      </div>

      <button
        onClick={handleSave}
        className={`w-full py-2 font-medium text-xs border transition-colors ${
          user?.isSave
            ? 'bg-emerald-600 border-emerald-600 text-white hover:bg-emerald-700'
            : 'bg-black border-black text-white hover:bg-gray-800'
        }`}
      >
        {user?.isSave ? 'SAVED' : '+ SAVE USER'}
      </button>
    </div>
  );
}