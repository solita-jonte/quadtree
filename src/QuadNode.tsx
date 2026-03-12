import React, { useRef, type JSX } from "react";

export const QuadNode: React.FC<{ className?: string }> = ({ className }) => {

    const thisNode = useRef<HTMLDivElement>(null);
    const [quads, setQuads] = React.useState<JSX.Element[]>([]);

    const handleMouseMove = () => {
        if (quads.length > 0 || !thisNode.current) {
            return;
        }
        const { width, height } = thisNode.current.getBoundingClientRect();
        if (width < 3 || height < 3) {
            return;
        }
        setQuads([
            <QuadNode key="1" />,
            <QuadNode key="2" />,
            <QuadNode key="3" />,
            <QuadNode key="4" />,
        ]);
    };

    return (
        <div
            ref={thisNode}
            className={`grid-container ${className ?? ""}`}
            onMouseMove={handleMouseMove}
        >
            {quads}
        </div>
    );
}

export default QuadNode
