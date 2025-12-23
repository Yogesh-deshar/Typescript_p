import React, { useState } from "react";

interface DropdownItem {
  label: string;
  onClick: () => void;
}

interface DropdownProps {
  items: DropdownItem[];
}

const items: DropdownItem[] = [
  { label: "Profile", onClick: () => console.log("Profile clicked") },
  { label: "Settings", onClick: () => console.log("Settings clicked") },
  { label: "Logout", onClick: () => console.log("Logout clicked") },
];

const Dropdown: React.FC<DropdownProps> = () => {
  const [open, setOpen] = useState(false);

  const toggleDropdown = () => setOpen(!open);

  return (
    <div className="dropdown">
      <button onClick={toggleDropdown}>Menu</button>
      {open && (
        <ul className="dropdown-menu">
          {items.map((item, idx) => (
            <li key={idx} onClick={item.onClick}>
              {item.label}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Dropdown;
