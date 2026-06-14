const sr = ScrollReveal({
    reset: true,
    distance: "200px",
    duration: 2500,
    delay: 400
});

sr.reveal(".one", {delay: 200, origin: "right"});
sr.reveal(".second", {delay: 200, origin: "left"});
// sr.reveal(".two", {delay: 50, origin: "bottom"});



