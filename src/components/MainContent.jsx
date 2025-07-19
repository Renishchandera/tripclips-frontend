import MainContentStyles from '../css/MainContentStyles.module.css';

export default function MainContent()
{
      const items = [];

  for (let i = 0; i < 100; i++) {
    items.push(  <p className='w-64 h-36 bg-muted-foreground m-1 '>This is content</p>);
  }
    return(
        <>
        <section className={`flex flex-row justify-around flex-wrap ${MainContentStyles["tcdAppMainContent"]} overflow-x-hidden overflow-y-auto'`}>
            {
                items
            }
         </section>         
        </>
    )
}