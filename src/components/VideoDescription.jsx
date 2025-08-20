import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";

export default function VideoDescription() {
    const videoDescriptionData = {
        description: `
        This is the Long Description of Video.This is the Long Description of Video.This is the Long Description of Video.This is the Long Description of Video.This is the Long Description of Video.
        This is the Long Description of Video.This is the Long Description of Video.This is the Long Description of Video.
        This is the Long Description of Video.This is the Long Description of Video.


        \n\n
        This is the Long Description of Video.This is the Long Description of Video.This is the Long Description of Video.This is the Long Description of Video.

        `
    }
    return (
        <section className="overflow-y-auto overflowx-hidden bg-slate-300">
            <Accordion type="single" collapsible>
                <AccordionItem value="item-1">
                    <AccordionTrigger>Description</AccordionTrigger>
                    <AccordionContent>
                       {videoDescriptionData.description}
                    </AccordionContent>
                </AccordionItem>
            </Accordion>
        </section>
    );
}