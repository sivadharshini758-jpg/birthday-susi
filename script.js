/* =====================================================
   BIRTHDAY WEBSITE
   COMPLETE SCRIPT
===================================================== */

console.log("Birthday website started");


/* =====================================================
   ELEMENTS
===================================================== */

const bowArea =
    document.getElementById("bowArea");

const bow =
    document.getElementById("bow");

const arrow =
    document.getElementById("arrow");

const bowString =
    document.getElementById("bowString");

const intro =
    document.getElementById("intro");

const birthdayScene =
    document.getElementById("birthdayScene");

const memoriesButton =
    document.getElementById("memoriesButton");

const memoriesScene =
    document.getElementById("memoriesScene");

const bgMusic =
    document.getElementById("bgMusic");

const musicButton =
    document.getElementById("musicButton");


/* =====================================================
   ARROW VARIABLES
===================================================== */

let dragging = false;
let launched = false;

let startX = 0;
let startY = 0;

let currentX = 0;
let currentY = 0;

const MAX_PULL = 60;


/* =====================================================
   POINTER DOWN
===================================================== */

document.addEventListener(
    "pointerdown",
    function (event) {

        if (launched) return;

        const rect =
            bowArea.getBoundingClientRect();

        const extra = 30;

        const inside =
            event.clientX >= rect.left - extra &&
            event.clientX <= rect.right + extra &&
            event.clientY >= rect.top - extra &&
            event.clientY <= rect.bottom + extra;

        if (!inside) return;

        dragging = true;

        startX = event.clientX;
        startY = event.clientY;

        currentX = 0;
        currentY = 0;

        console.log("Arrow grabbed");

        event.preventDefault();

    },
    {
        passive: false
    }
);


/* =====================================================
   POINTER MOVE
===================================================== */

document.addEventListener(
    "pointermove",
    function (event) {

        if (!dragging || launched)
            return;

        let dx =
            event.clientX - startX;

        let dy =
            event.clientY - startY;

        const distance =
            Math.sqrt(
                dx * dx +
                dy * dy
            );

        /*
            Limit maximum pulling distance.
        */

        if (distance > MAX_PULL) {

            const ratio =
                MAX_PULL / distance;

            dx *= ratio;
            dy *= ratio;

        }

        currentX = dx;
        currentY = dy;


        /*
            Arrow follows finger/mouse
            in ANY direction.
        */

        arrow.setAttribute(
            "transform",
            `translate(${currentX} ${currentY})`
        );


        /*
            Bow string follows arrow.
        */

        bowString.setAttribute(
            "d",
            `
            M70 40
            L${70 + currentX} ${100 + currentY}
            L70 160
            `
        );

        event.preventDefault();

    },
    {
        passive: false
    }
);


/* =====================================================
   POINTER UP
===================================================== */

document.addEventListener(
    "pointerup",
    function () {

        if (!dragging || launched)
            return;

        dragging = false;

        const distance =
            Math.sqrt(
                currentX * currentX +
                currentY * currentY
            );

        if (distance >= 12) {

            launchArrow();

        } else {

            resetArrow();

        }

    }
);


/* =====================================================
   POINTER CANCEL
===================================================== */

document.addEventListener(
    "pointercancel",
    function () {

        if (!dragging || launched)
            return;

        dragging = false;

        resetArrow();

    }
);


/* =====================================================
   RESET ARROW
===================================================== */

function resetArrow() {

    arrow.style.transition =
        "transform .25s ease";

    arrow.style.opacity = "1";

    arrow.setAttribute(
        "transform",
        "translate(0 0)"
    );

    bowString.style.transition =
        "all .25s ease";

    bowString.setAttribute(
        "d",
        "M70 40 L70 100 L70 160"
    );

    currentX = 0;
    currentY = 0;

}


/* =====================================================
   LAUNCH ARROW
===================================================== */

function launchArrow() {

    launched = true;

    const instruction =
        document.querySelector(
            ".instruction"
        );

    if (instruction) {

        instruction.style.opacity =
            "0";

    }


    /*
        Release bow string.
    */

    bowString.style.transition =
        "all .12s ease";

    bowString.setAttribute(
        "d",
        "M70 40 L70 100 L70 160"
    );


    /*
        Find heart.
    */

    const heart =
        document.querySelector(
            ".big-heart"
        );

    if (!heart) {

        showBirthday();

        return;

    }


    /*
        Get heart screen position.
    */

    const heartRect =
        heart.getBoundingClientRect();

    const heartCenterX =
        heartRect.left +
        heartRect.width / 2;

    const heartCenterY =
        heartRect.top +
        heartRect.height / 2;


    /*
        Get SVG position.
    */

    const bowRect =
        bow.getBoundingClientRect();

    const svgWidth = 250;
    const svgHeight = 200;

    const scaleX =
        svgWidth /
        bowRect.width;

    const scaleY =
        svgHeight /
        bowRect.height;


    /*
        Convert heart screen
        position into SVG position.
    */

    const targetHeartX =
        (
            heartCenterX -
            bowRect.left
        ) * scaleX;

    const targetHeartY =
        (
            heartCenterY -
            bowRect.top
        ) * scaleY;


    /*
        Arrow tip position
        in SVG coordinates.
    */

    const arrowTipX = 185;
    const arrowTipY = 100;


    /*
        Calculate trajectory.
    */

    const targetX =
        targetHeartX -
        arrowTipX;

    const targetY =
        targetHeartY -
        arrowTipY;


    /*
        Current position → heart.
    */

    arrow.style.transition =
        "transform 1s cubic-bezier(.12,.75,.2,1)";


    arrow.setAttribute(
        "transform",
        `translate(${targetX} ${targetY})`
    );


    /*
        Arrow enters heart.
    */

    setTimeout(
        function () {

            arrow.style.opacity =
                "0";

            heartImpact();

        },
        1000
    );

}


/* =====================================================
   HEART IMPACT
===================================================== */

function heartImpact() {

    const heart =
        document.querySelector(
            ".big-heart"
        );

    if (!heart) {

        showBirthday();

        return;

    }


    /*
        Stop normal heartbeat.
    */

    heart.style.animation =
        "none";


    /*
        Impact animation.
    */

    heart.style.transition =
        "transform .18s ease";

    heart.style.transform =
        "rotate(-45deg) scale(1.25)";


    /*
        Heart particles.
    */

    createHeartExplosion();


    setTimeout(
        function () {

            heart.style.transform =
                "rotate(-45deg) scale(1)";

        },
        220
    );


    /*
        Birthday screen.
    */

    setTimeout(
        function () {

            showBirthday();

        },
        650
    );

}


/* =====================================================
   HEART PARTICLES
===================================================== */

function createHeartExplosion() {

    const heart =
        document.querySelector(
            ".big-heart"
        );

    if (!heart) return;

    const rect =
        heart.getBoundingClientRect();

    const centerX =
        rect.left +
        rect.width / 2;

    const centerY =
        rect.top +
        rect.height / 2;


    for (
        let i = 0;
        i < 32;
        i++
    ) {

        const particle =
            document.createElement(
                "span"
            );

        particle.textContent = "♥";

        particle.style.position =
            "fixed";

        particle.style.left =
            `${centerX}px`;

        particle.style.top =
            `${centerY}px`;

        particle.style.zIndex =
            "9999";

        particle.style.pointerEvents =
            "none";

        particle.style.fontSize =
            `${8 + Math.random() * 14}px`;

        particle.style.color =
            randomHeartColor();

        document.body.appendChild(
            particle
        );


        const angle =
            Math.random() *
            Math.PI *
            2;

        const distance =
            50 +
            Math.random() * 130;

        const x =
            Math.cos(angle) *
            distance;

        const y =
            Math.sin(angle) *
            distance;


        const animation =
            particle.animate(
                [
                    {
                        transform:
                            "translate(-50%, -50%) scale(.2)",

                        opacity: 1
                    },

                    {
                        transform:
                            `translate(${x}px, ${y}px) scale(1)`,

                        opacity: 0
                    }
                ],
                {
                    duration:
                        650 +
                        Math.random() * 450,

                    easing:
                        "cubic-bezier(.2,.8,.3,1)"
                }
            );


        animation.onfinish =
            function () {

                particle.remove();

            };

    }

}


/* =====================================================
   RANDOM HEART COLOR
===================================================== */

function randomHeartColor() {

    const colors = [
        "#ef4d80",
        "#ff7fa3",
        "#ffb1c3",
        "#d62963",
        "#f6b95d"
    ];

    return colors[
        Math.floor(
            Math.random() *
            colors.length
        )
    ];

}


/* =====================================================
   SHOW BIRTHDAY SCREEN
===================================================== */

function showBirthday() {

    console.log(
        "Birthday screen shown"
    );


    intro.style.transition =
        "opacity .9s ease";

    intro.style.opacity =
        "0";


    /*
        Start cute butterflies.
    */

    createButterflies(
        "butterflyContainer",
        12
    );


    setTimeout(
        function () {

            intro.style.display =
                "none";

            birthdayScene.classList.add(
                "show"
            );

        },
        700
    );

}


/* =====================================================
   CREATE BUTTERFLIES
===================================================== */

function createButterflies(
    containerId,
    amount
) {

    const container =
        document.getElementById(
            containerId
        );

    if (!container) return;


    container.innerHTML = "";


    for (
        let i = 0;
        i < amount;
        i++
    ) {

        const butterfly =
            document.createElement(
                "div"
            );

        butterfly.className =
            "butterfly";


        butterfly.style.top =
            `${10 + Math.random() * 80}%`;


        const size =
            12 +
            Math.random() * 12;

        butterfly.style.width =
            `${size}px`;

        butterfly.style.height =
            `${size * .75}px`;


        butterfly.style.setProperty(
            "--duration",
            `${8 + Math.random() * 8}s`
        );


        butterfly.style.animationDelay =
            `${-Math.random() * 12}s`;


        container.appendChild(
            butterfly
        );

    }

}


/* =====================================================
   MEMORIES BUTTON
   PHOTOS + MUSIC START TOGETHER
===================================================== */

memoriesButton.addEventListener(
    "click",
    function () {

        console.log(
            "Opening memories..."
        );


        /*
            Create background butterflies.
        */

        createButterflies(
            "memoryButterflies",
            15
        );


        /*
            Open memories screen.
        */

        memoriesScene.classList.add(
            "show"
        );


        /*
            Prepare photo animations.
        */

        prepareMemoryCards();


        /*
            START SONG IMMEDIATELY.

            Because this happens inside
            the user's click/touch event,
            browser autoplay restrictions
            normally allow it.
        */

        if (bgMusic) {

            bgMusic.volume = 0.45;

            bgMusic.currentTime = 0;


            const musicPromise =
                bgMusic.play();


            if (musicPromise !== undefined) {

                musicPromise
                    .then(
                        function () {

                            console.log(
                                "Our song started ❤️"
                            );


                            if (musicButton) {

                                musicButton.textContent =
                                    "🎵 Pause Our Song";

                            }

                        }
                    )
                    .catch(
                        function (error) {

                            console.log(
                                "Music could not start:",
                                error
                            );

                        }
                    );

            }

        }

    }
);


/* =====================================================
   MEMORY CARD ANIMATION
===================================================== */

function prepareMemoryCards() {

    const cards =
        document.querySelectorAll(
            ".memory-card"
        );


    cards.forEach(
        function (card, index) {

            card.style.setProperty(
                "--rotation",
                "0deg"
            );


            card.style.setProperty(
                "--delay",
                `${index * 0.18}s`
            );

        }
    );

}


/* =====================================================
   MUSIC BUTTON
===================================================== */

musicButton.addEventListener(
    "click",
    function (event) {

        /*
            Prevent the memories screen
            from being triggered again.
        */

        event.stopPropagation();


        if (bgMusic.paused) {

            bgMusic.play();

            musicButton.textContent =
                "🎵 Pause Our Song";

        } else {

            bgMusic.pause();

            musicButton.textContent =
                "🎵 Play Our Song";

        }

    }
);


/* =====================================================
   IMAGE ERROR HANDLING
===================================================== */

document
    .querySelectorAll(
        ".memory-card img"
    )
    .forEach(
        function (image) {

            image.addEventListener(
                "error",
                function () {

                    console.log(
                        "Image not found:",
                        image.src
                    );

                }
            );

        }
    );