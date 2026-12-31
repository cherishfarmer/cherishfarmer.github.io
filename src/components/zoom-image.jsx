import React, {useRef, useState} from "react";

// An image that opens larger over a dimmed page. Click anywhere or press Esc to close.
export const ZoomImage = ({ src, alt = "", label = "Enlarge image", className }) => {
    const dialog = useRef(null);
    const [opened, setOpened] = useState(false); // the large copy only loads once it's needed
    const [size, setSize] = useState(null);

    const open = () => {
        setOpened(true);
        dialog.current.showModal();
    };

    return (
        <>
            <button type="button" className="zoom-button" onClick={open} aria-label={label}>
                <img className={className} src={src} alt={alt}/>
            </button>
            <dialog ref={dialog} className="lightbox" aria-label={label} onClick={() => dialog.current.close()}>
                {opened && (
                    <img src={src} alt={alt}
                         onLoad={(e) => setSize({ width: e.target.naturalWidth, height: e.target.naturalHeight })}
                         style={size && {
                             "--ratio": size.width / size.height,
                             // keeps small pixel art crisp when it's scaled up
                             imageRendering: size.width <= 320 ? "pixelated" : "auto",
                         }}/>
                )}
            </dialog>
        </>
    );
};
