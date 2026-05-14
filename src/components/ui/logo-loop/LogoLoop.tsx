import React from "react";
import "./LogoLoop.css";

interface LogoItem {
    logo: string;
    alt: string;
}

interface LogoLoopProps {
    items: LogoItem[];
    direction?: 'left' | 'right';
    speed?: 'fast' | 'slow';
}

const LogoLoop: React.FC<LogoLoopProps> = ({ items, direction = 'left', speed = 'slow' }) => {
    return (
        <div className={`scroller ${speed}`} data-direction={direction}>
            <ul className="tag-list scroller__inner">
                {items.map((item, index) => (
                    <li key={index}>
                        <img src={item.logo} alt={item.alt} />
                    </li>
                ))}
                {/* Duplicate list for seamless loop - handled by CSS often, but React implementation might need explicit duplication if not using CSS mask/animation only on one list. 
            The react-bits implementation usually handles duplication or assumes CSS animation on the container. 
            Looking at standard infinite scroll marquee implementations, duplicating the list is common.
        */}
                {items.map((item, index) => (
                    <li key={`duplicate-${index}`}>
                        <img src={item.logo} alt={item.alt} />
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default LogoLoop;
