import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { forwardRef } from "react";
import "./Style.css";


const MovingStripAni=forwardRef((props,ref)=>{
    useGSAP(() => {
    window.addEventListener("wheel",(dets)=>{
        if(dets.deltaY>0){
            gsap.to(".marque",{
            transform:"translateX(-200%)",
            duration:2,
            // delay:1,
            repeat:-1,
            ease:"none"
            })
            gsap.to(".marque img",{
                rotate:180,
            })

        }else{
            gsap.to(".marque",{
            transform:"translateX(0%)",
            duration:2,
            // delay:1,
            repeat:-1,
            ease:"none"
        })
            gsap.to(".marque img",{
                rotate:360,
            })
        }
    })
  });

  return (
    <div ref={ref} id="page2" className="mb-20">
        <div id="move">
            <div class="marque">
                <h1>THRIVE BEYOND LIMIT</h1>
                <img src="https://brandium-nl.onrender.com/images/arrow-br.svg" alt=""/>
            </div>
            <div class="marque">
                <h1>THRIVE BEYOND LIMIT</h1>
                <img src="https://brandium-nl.onrender.com/images/arrow-br.svg" alt=""/>
            </div>
            <div class="marque">
                <h1>THRIVE BEYOND LIMIT</h1>
                <img src="https://brandium-nl.onrender.com/images/arrow-br.svg" alt=""/>
            </div>
            <div class="marque">
                <h1>THRIVE BEYOND LIMIT</h1>
                <img src="https://brandium-nl.onrender.com/images/arrow-br.svg" alt=""/>
            </div>
            <div class="marque">
                <h1>THRIVE BEYOND LIMIT</h1>
                <img src="https://brandium-nl.onrender.com/images/arrow-br.svg" alt=""/>
            </div>
            <div class="marque">
                <h1>THRIVE BEYOND LIMIT</h1>
                <img src="https://brandium-nl.onrender.com/images/arrow-br.svg" alt=""/>
            </div>
        </div>
    </div>
  );
});

export default MovingStripAni;