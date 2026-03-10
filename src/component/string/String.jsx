import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import React, { useRef } from "react";

function String() {

  const stringRef = useRef(null);

  const path = "M 10 100 Q 500 100 990 100";

  useGSAP(() => {

    const string = stringRef.current;

    string.addEventListener("mousemove", function (dets) {

      const newPath = `M 10 100 Q ${dets.x} ${dets.y} 990 100`;

      gsap.to("svg path", {
        attr: { d: newPath },
        duration: 0.3,
        ease: "power4.out",
      });

    });

    string.addEventListener("mouseleave", function () {

      gsap.to("svg path", {
        attr: { d: path },
        duration: 1.5,
        ease: "elastic.out(1,0.2)",
      });

    });

  });

  return (
    <div ref={stringRef}>
      <svg width="1000" height="200">
        <path
          d="M 10 100 Q 500 100 990 100"
          stroke="black"
          fill="transparent"
        />
      </svg>
    </div>
  );
}

export default String;