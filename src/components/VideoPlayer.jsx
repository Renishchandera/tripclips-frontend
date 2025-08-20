import VideoPlayerStyles from '../css/VideoPlayerStyles.module.css';

export default function VideoPlayer({url, ...props})
{
    const classStyles = `
        ${VideoPlayerStyles["tcdAppMainPlayer"]} 
        bg-muted-foreground
    `
 
    return(
        <>
            <video controls={true} className={classStyles} {...props}>
                <source src={url}/>
            </video>
        </>
    )
}