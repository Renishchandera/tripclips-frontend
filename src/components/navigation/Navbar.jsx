import React from "react";

export default function Navbar({children, navButtons,navbarName, vertical = true, ...props})
{   console.log(children);
    return(
     
        <>
       <section className="w-full my-1 px-2 py-2 bg-slate-100 border-2 rounded-sm border-primary">
         <section className="text-primary">
            {navbarName && navbarName}
        </section>
        <section className={`flex flex-${vertical ? "col" : "row"} `}>
            {/* iterate and render all navButtons */}
            {React.Children.map(children, (child) => {
                return <div>{child}</div>
            })}
        </section>
       </section>
        </>
    );
}