import {Earth} from 'lucide-react';


export default function({navigationName,...props})
{
    return (
        <section className="bg-background text-primary my-1 py-1 border rounded-1"  {...props} >
            <a href={`/${navigationName}`} className='flex flex-row items-center justify-around hover:bg-primary-foreground'>
            {/* Icon */}
            
            <Earth size={24}/>
           
            {/* Navigation Name */}
            <span className='text-md'>
                {navigationName}
            </span>
             </a>
        </section>
    );
}