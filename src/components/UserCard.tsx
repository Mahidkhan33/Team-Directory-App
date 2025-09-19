import React from "react";
import Button from "./Button";
import type { UserInfo } from "../data/users";

interface UserCardProps {
  user: UserInfo;
  onToggleFavourite: (id: number) => void;
}

const UserCard: React.FC<UserCardProps> = ({ user, onToggleFavourite }) => {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 flex flex-col sm:flex-row items-center sm:items-start gap-6 hover:shadow-xl hover:scale-[1.02] transition-transform duration-200">
      <img
        className="w-20 h-20 rounded-full object-cover border-4 border-cyan-500 shadow-md"
        src={user.avatar}
        alt={user.name}
      />

      <div className="flex-1 text-center sm:text-left">
        <h3 className="font-bold text-xl text-gray-900">{user.name}</h3>
        <p className="text-sm text-cyan-600 font-medium">{user.role}</p>
        <p className="text-sm text-gray-500">{user.email}</p>
      </div>

      <div className="mt-3 sm:mt-0">
        <Button
          onClick={() => onToggleFavourite(user.id)}
          variant={user.isFavourite ? "danger" : "primary"}
          className="w-full sm:w-auto"
        >
          {user.isFavourite ? "Remove" : "Add to Favourites"}
        </Button>
      </div>
    </div>
  );
};

export default UserCard;
