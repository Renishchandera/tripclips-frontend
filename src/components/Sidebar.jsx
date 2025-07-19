import Navbar from "./navigation/Navbar";
import NavButton from "./navigation/NavButton";
import { Button } from "./ui/button";
import SidebarStyles from "../css/SidebarStyles.module.css";
import {X} from 'lucide-react';
export default function Sidebar()
{
    return(
        <>
            <section className={`${SidebarStyles["tcdAppSidebar"]} ${SidebarStyles["tcdAppSidebarHidden"]} fixed h-dvh p-1 overflow-x-hidden overflow-y-auto flex flex-col bg-background border-primary border-2`}>
            <div className="flex flex-col items-center">
                <Navbar navbarName={"Main Navigation"} vertical={true}>
                    <NavButton navigationName={"Explore"} path="/"></NavButton>
                    <NavButton navigationName={"Subscriptions"} path="/trail"></NavButton>
                    <NavButton navigationName={"Saved"} path="/"></NavButton>
                </Navbar>
                {/* <Navbar navbarName={"Second Navigation"} vertical={true}>
                    <NavButton navigationName={"Explore"}></NavButton>
                    <NavButton navigationName={"Explore"}></NavButton>
                    <NavButton navigationName={"Explore"}></NavButton>
                </Navbar>
                 <Navbar navbarName={"Second Navigation"} vertical={true}>
                    <NavButton navigationName={"Explore"}></NavButton>
                    <NavButton navigationName={"Explore"}></NavButton>
                    <NavButton navigationName={"Explore"}></NavButton>
                </Navbar>
                 <Navbar navbarName={"Second Navigation"} vertical={true}>
                    <NavButton navigationName={"Explore"}></NavButton>
                    <NavButton navigationName={"Explore"}></NavButton>
                    <NavButton navigationName={"Explore"}></NavButton>
                </Navbar>
                 <Navbar navbarName={"Second Navigation"} vertical={true}>
                    <NavButton navigationName={"Explore"}></NavButton>
                    <NavButton navigationName={"Explore"}></NavButton>
                    <NavButton navigationName={"Explore"}></NavButton>
                </Navbar>
                 <Navbar navbarName={"Second Navigation"} vertical={true}>
                    <NavButton navigationName={"Explore"}></NavButton>
                    <NavButton navigationName={"Explore"}></NavButton>
                    <NavButton navigationName={"Explore"}></NavButton>
                </Navbar> */}
            </div> 
            </section>
            
        </>
    );
}