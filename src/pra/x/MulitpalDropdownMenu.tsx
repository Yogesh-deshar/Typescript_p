import { useState } from "react";

type MunuValue = {
  label: string;
  onClick?: () => void;
  submenu?: MunuValue[];
};

interface MulitpalDropdownMenuProps {
  items?: MunuValue[];
}

export default function MulitpalDropdownMenu({
  items = [],
}: MulitpalDropdownMenuProps) {
  const [open, setOpen] = useState<null | number>(null);
  const [submenuOpen, setSubmenuOpen] = useState<null | number>(null);
  const toggleMenu = (index: number) => {
    setOpen(open === index ? null : index);
    setSubmenuOpen(null);
  };

  const toggleSubmenu = () => {
    setSubmenuOpen(submenuOpen);
  };

  return (
    <>
      <nav>
        <ul className="flex relative space-x-4 ml-10">
          {items.map((mitem, indexs) => {
            return (
              <li key={indexs} className="relative">
                <button
                  className="border pl-5 pr-5 pt-2 pb-2 rounded-2xl"
                  onClick={() => toggleMenu(indexs)}
                >
                  {mitem.label}
                </button>
                {open === indexs && mitem.submenu && (
                  <ul className="absolute top-full left-0 mt-1 bg-white border rounded shadow w-48">
                    {mitem.submenu.map((Sitem, subidx) => {
                      return (
                        <li
                          className="px-4 py-2 hover:bg-gray-200 cursor-pointer"
                          key={subidx}
                          onClick={Sitem.onClick}
                        >
                          <button onClick={toggleSubmenu}>{Sitem.label}</button>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
}
