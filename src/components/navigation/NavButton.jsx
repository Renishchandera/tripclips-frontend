import {Earth} from 'lucide-react';


export default function({navigationName,path, iconName, ...props})
{
    return (
        <section className="bg-background text-primary my-1 py-1 border rounded-1"  {...props} >
            <a href={`${path}`} className='flex flex-row items-center justify-start hover:bg-primary-foreground p-1'>
            {/* Icon */}
            
            <Earth size={24} className='mr-6 ml-1'/>

            {/* Navigation Name */}
                <span className='text-md'>
                    {navigationName}
                </span>
            </a>
        </section>
    );
}