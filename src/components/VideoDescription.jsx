import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";

export default function VideoDescription({description}) {
  const videoDescriptionData = {
    description: `
This is the long description of the video. It can include multiple lines, 
details about the trail, travel tips, links, or hashtags. Keep it readable 
and structured for the viewer. 

This is the long description of the video. It can include multiple lines, 
details about the trail, travel tips, links, or hashtags. Keep it readable 
and structured for the viewer.
    `
  };

  return (
    <section className="bg-card rounded-xl shadow-inner p-4">
      <Accordion type="single" collapsible>
        <AccordionItem value="item-1">
          <AccordionTrigger className="text-lg font-semibold">
            Description
          </AccordionTrigger>
          <AccordionContent className="text-sm text-muted-foreground whitespace-pre-wrap">
            {description && description}
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </section>
  );
}
