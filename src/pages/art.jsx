import React from "react";
import {FilterBar} from "../components/filter-bar.jsx";
import {ZoomImage} from "../components/zoom-image.jsx";
import {useFilter} from "../components/use-filter.js";

const categories = ["Digital", "Studies", "Game Assets", "Traditional"];

const artwork = [
    { src: "/media/digital/original/candice.png", shape: "art-square", category: "Digital" },
    { src: "/media/digital/original/cloudcar.jpg", shape: "art-square", category: "Digital" },
    { src: "/media/digital/original/IMG_0171.png", shape: "art-square", category: "Digital" },
    { src: "/media/digital/original/IMG_0179.png", shape: "art-square", category: "Digital" },
    { src: "/media/digital/original/IMG_0199.png", shape: "art-square", category: "Digital" },
    { src: "/media/digital/original/yukari_.jpg", shape: "art-square", category: "Digital" },
    { src: "/media/digital/original/IMG_0331.png", shape: "art-square", category: "Digital" },
    { src: "/media/digital/original/IMG_0488.png", shape: "art-square", category: "Digital" },
    { src: "/media/digital/original/IMG_0489.png", shape: "art-square", category: "Digital" },
    { src: "/media/digital/original/IMG_0505.png", shape: "art-square", category: "Digital" },
    { src: "/media/digital/studies/IMG_0495.png", shape: "art-square", category: "Studies" },
    { src: "/media/digital/studies/IMG_0408.png", shape: "art-square", category: "Studies" },
    { src: "/media/digital/studies/IMG_0407.png", shape: "art-square", category: "Studies" },
    { src: "/media/digital/studies/IMG_0406.png", shape: "art-square", category: "Studies" },
    { src: "/media/digital/studies/IMG_0487.png", shape: "art-square", category: "Studies" },
    { src: "/media/digital/studies/IMG_0494.png", shape: "art-square", category: "Studies" },
    { src: "/media/digital/studies/IMG_0184.png", shape: "art-square", category: "Studies" },
    { src: "/media/digital/studies/IMG_0183.png", shape: "art-square", category: "Studies" },
    // Tapioca Terrace
    { src: "/media/digital/tapioca-terrace/boba-window.png", shape: "art-rect", category: "Game Assets", title: "Boba by the window" },
    { src: "/media/digital/tapioca-terrace/boba-shop.png", shape: "art-square", category: "Game Assets", title: "Boba shop" },
    { src: "/media/digital/tapioca-terrace/milk-tea.png", shape: "art-square", category: "Game Assets", title: "Milk tea with boba" },
    { src: "/media/digital/tapioca-terrace/taro-milk-tea.png", shape: "art-square", category: "Game Assets", title: "Taro milk tea" },
    { src: "/media/digital/tapioca-terrace/strawberry-green-tea.png", shape: "art-square", category: "Game Assets", title: "Strawberry green tea" },
    { src: "/media/digital/tapioca-terrace/farmhouse.png", shape: "art-square", category: "Game Assets", title: "Farmhouse" },
    { src: "/media/digital/tapioca-terrace/fountain.png", shape: "art-square", category: "Game Assets", title: "Fountain" },
    { src: "/media/digital/tapioca-terrace/lily-of-the-valley.png", shape: "art-square", category: "Game Assets", title: "Lily of the valley" },
    { src: "/media/digital/tapioca-terrace/tea-drying-rack.png", shape: "art-square", category: "Game Assets", title: "Tea drying rack" },
    { src: "/media/digital/tapioca-terrace/park-bench.png", shape: "art-square", category: "Game Assets", title: "Park bench" },
    { src: "/media/digital/tapioca-terrace/lamp-post.png", shape: "art-square", category: "Game Assets", title: "Lamp post" },
    { src: "/media/digital/tapioca-terrace/cherubit.png", shape: "art-square", category: "Game Assets", title: "Pixel portrait" },
    { src: "/media/digital/assets/coffeepocalypse.png", shape: "art-square", category: "Game Assets" },
    { src: "/media/digital/assets/IMG_0128.png", shape: "art-square", category: "Game Assets" },
    { src: "/media/digital/assets/cool_bear.gif", shape: "art-square", category: "Game Assets" },
    { src: "/media/digital/assets/dustdevil.gif", shape: "art-square", category: "Game Assets" },
    { src: "/media/digital/assets/golem.gif", shape: "art-square", category: "Game Assets" },
    { src: "/media/digital/assets/iceball.gif", shape: "art-square", category: "Game Assets" },
    { src: "/media/digital/assets/oil_slime.gif", shape: "art-square", category: "Game Assets" },
    { src: "/media/digital/assets/penguinguy.gif", shape: "art-square", category: "Game Assets" },
    { src: "/media/digital/assets/sun.gif", shape: "art-square", category: "Game Assets" },
    { src: "/media/digital/assets/warthog.gif", shape: "art-square", category: "Game Assets" },
    { src: "/media/digital/assets/yarnball.gif", shape: "art-square", category: "Game Assets" },
    { src: "/media/digital/assets/cactus.gif", shape: "art-square", category: "Game Assets" },
    { src: "/media/digital/assets/plasticky.gif", shape: "art-square", category: "Game Assets" },
    { src: "/media/digital/assets/elephant.gif", shape: "art-square", category: "Game Assets" },
    { src: "/media/digital/assets/bigsquarebutton.webp", shape: "art-square", category: "Game Assets" },
    { src: "/media/digital/assets/Frame_1321317458.webp", shape: "art-square", category: "Game Assets" },
    { src: "/media/digital/assets/gameovermenu.webp", shape: "art-square", category: "Game Assets" },
    { src: "/media/digital/original/IMG_0504.png", shape: "art-rect", category: "Digital" },
    { src: "/media/digital/assets/cheetah.gif", shape: "art-rect", category: "Game Assets" },
    { src: "/media/digital/assets/fox_fort.gif", shape: "art-rect", category: "Game Assets" },
    { src: "/media/digital/assets/tower.gif", shape: "art-rect", category: "Game Assets" },
    { src: "/media/traditional/drawing/IMG_7222.jpg", shape: "art-rect", category: "Traditional" },
    { src: "/media/traditional/drawing/IMG_7888.jpg", shape: "art-rect", category: "Traditional" },
    { src: "/media/traditional/drawing/IMG_20220914_144826828.jpg", shape: "art-rect", category: "Traditional" },
    { src: "/media/traditional/drawing/IMG_20221114_184320_637.jpg", shape: "art-rect", category: "Traditional" },
];

export const Art = () => {
    const [category, setCategory] = useFilter();
    const visible = artwork.filter((art) => category === "All" || art.category === category);

    return (
        <>
            <h1>Artwork</h1>
            <FilterBar label="Filter artwork" options={categories} selected={category} onSelect={setCategory}/>
            <div className="art-grid">
                {visible.map(({ src, shape, title }) => (
                    <div key={src} className="art-item"
                         style={{ viewTransitionName: `art-${artwork.findIndex((art) => art.src === src)}` }}>
                        <ZoomImage className={`main-art ${shape}`} src={src} alt={title} label={`Enlarge ${title ?? "artwork"}`}/>
                    </div>
                ))}
            </div>
        </>
    )
}
