import React, { useState } from "react";

interface MenuItem {
  label: string;
  onClick?: () => void;
  submenu?: MenuItem[];
}

interface DropdownProps {
  items: MenuItem[];
}

const DropdownMenu: React.FC<DropdownProps> = ({ items }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [submenuOpenIndex, setSubmenuOpenIndex] = useState<number | null>(null);

  const toggleMenu = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
    // Close submenu when main menu toggles
    setSubmenuOpenIndex(null);
  };

  const toggleSubmenu = (index: number) => {
    setSubmenuOpenIndex(submenuOpenIndex === index ? null : index);
  };

  return (
    <nav>
      <ul className="flex space-x-4 bg-gray-100 p-3">
        {items.map((item, idx) => (
          <li key={idx} className="relative">
            <button
              onClick={() => toggleMenu(idx)}
              className="px-4 py-2 bg-white rounded shadow"
            >
              {item.label}
            </button>
            {openIndex === idx && item.submenu && (
              <ul className="absolute top-full left-0 mt-1 bg-white border rounded shadow w-48">
                {item.submenu.map((subitem, subidx) => (
                  <li key={subidx} className="relative">
                    {subitem.submenu ? (
                      <>
                        <button
                          onClick={() => toggleSubmenu(subidx)}
                          className="w-full text-left px-4 py-2 hover:bg-gray-200 flex justify-between items-center"
                        >
                          {subitem.label}
                          <span>&gt;</span>
                        </button>
                        {submenuOpenIndex === subidx && (
                          <ul className="absolute top-0 left-full mt-0 bg-white border rounded shadow w-48">
                            {subitem.submenu.map((deepItem, deepIdx) => (
                              <li
                                key={deepIdx}
                                onClick={deepItem.onClick}
                                className="px-4 py-2 hover:bg-gray-200 cursor-pointer"
                              >
                                {deepItem.label}
                              </li>
                            ))}
                          </ul>
                        )}
                      </>
                    ) : (
                      <button
                        onClick={subitem.onClick}
                        className="w-full text-left px-4 py-2 hover:bg-gray-200"
                      >
                        {subitem.label}
                      </button>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
};

// Example of usage
export default DropdownMenu;
