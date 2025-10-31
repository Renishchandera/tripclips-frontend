import React from "react";
import NavButton from "./NavButton";

export default function Navbar({ navButtons, navbarName, vertical = true }) {
  return (
    <section className="w-full my-2 px-1 sm:px-3 py-2 bg-background border rounded-md border-border shadow-sm">
      {navbarName && (
        <h3 className="text-sm font-semibold text-muted-foreground mb-2 tracking-wide">
          {navbarName}
        </h3>
      )}
      <nav className={`flex ${vertical ? "flex-col gap-1" : "flex-row gap-3 flex-wrap"}`}>
        {navButtons.map((btnInfo, index) => (
          <NavButton
            key={`${btnInfo.navigationName}-${index}`}
            navigationName={btnInfo.navigationName}
            iconName={btnInfo.iconName}
            path={btnInfo.path}
          />
        ))}
      </nav>
    </section>
  );
}