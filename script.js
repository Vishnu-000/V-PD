document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Navigation Menu Toggle
    const menuToggle = document.getElementById('menuToggle');
    const navLinksContainer = document.getElementById('navLinks');
    const navLinks = document.querySelectorAll('.nav-link');

    menuToggle.addEventListener('click', () => {
        menuToggle.classList.toggle('open');
        navLinksContainer.classList.toggle('open');
    });

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            menuToggle.classList.remove('open');
            navLinksContainer.classList.remove('open');
        });
    });

    // 2. Scroll Reveal Effect with IntersectionObserver
    const revealElements = document.querySelectorAll('.scroll-reveal');
    
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -40px 0px'
    });

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });

    // 3. Navigation Scrollspy & Header Control
    const sections = document.querySelectorAll('section[id]');
    let lastScrollY = window.scrollY;
    const navbar = document.getElementById('navbar');

    window.addEventListener('scroll', () => {
        const currentScrollY = window.scrollY;

        // Hide/Show navbar on scroll direction
        if (currentScrollY > 100) {
            if (currentScrollY > lastScrollY) {
                navbar.classList.add('scroll-down');
            } else {
                navbar.classList.remove('scroll-down');
            }
        } else {
            navbar.classList.remove('scroll-down');
        }
        lastScrollY = currentScrollY;

        // Update active nav-link
        let currentSectionId = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
            const sectionHeight = section.offsetHeight;
            if (currentScrollY >= sectionTop && currentScrollY < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    });

    // 4. Interactive ASIC Flow Data Switcher
    const stepData = {
        floorplanning: {
            title: "Floorplanning",
            desc: "Determined core boundaries, aspect ratios, target utilization, macro alignments, and halos. Defined placement keepout zones and channel spacings. Placed decoupling capacitors to manage early static IR drop predictions.",
            tool: "Synopsys ICC2",
            params: "Aspect Ratio, Chip Core Utilization, Macro Orientations, Halos"
        },
        powerplanning: {
            title: "Power Planning",
            desc: "Configured the Power Distribution Network (PDN). Placed power and ground rings, horizontal and vertical power straps, and standard cell power rails. Verified grid structures to maintain static and dynamic voltage drop requirements.",
            tool: "Synopsys ICC2",
            params: "VDD/VSS Rings, Power Straps, Rails, Decaps placement"
        },
        placement: {
            title: "Cell Placement",
            desc: "Executed standard cell placements and optimized densities to control logic routing congestion. Established macro cell bounds, set local blockages, and performed early buffer insertion to correct setup constraints.",
            tool: "Synopsys ICC2 / Design Compiler",
            params: "Congestion Analysis, Cell Placement Densities, Early Buffer Insertion"
        },
        cts: {
            title: "Clock Tree Synthesis (CTS)",
            desc: "Built clock tree distributions targeting low clock skew and latency. Coded CTS rules, inserted clock buffers/inverters, balanced capacitive loads, and configured clock shielding to limit dynamic power and signal interference.",
            tool: "Synopsys ICC2",
            params: "Clock Skew Target, Insertion Latency, Clock Buffer Scaling"
        },
        routing: {
            title: "Global & Detailed Routing",
            desc: "Successfully routed signal paths through 9 metal layers using global and detailed routing iterations. Resolved spacing crosstalk violations, debugged detailed routing grid structures, and satisfied antenna rule constraints.",
            tool: "Synopsys ICC2",
            params: "Antenna Margins, Routing Metal Grid Rules, Via Stack Designs"
        },
        sta: {
            title: "Static Timing Analysis (STA)",
            desc: "Performed timing verification across multiple design corners in PrimeTime. Validated setup, hold, and transition slack margins, accounted for On-Chip Variation (OCV) penalties, and analyzed crosstalk noise effects on signal nets.",
            tool: "Synopsys PrimeTime",
            params: "Setup/Hold Slacks, Crosstalk SI, OCV Scaling Factors"
        },
        signoff: {
            title: "Physical Signoff (DRC/LVS)",
            desc: "Ran complete physical signoff checks on the layout. Analyzed and resolved Design Rule Check (DRC) and Layout vs Schematic (LVS) Netlist mismatches. Inspected electromigration guidelines to verify the GDSII file.",
            tool: "Synopsys PrimeTime / StarRC / Calibre",
            params: "DRC Rules, LVS schematic mapping, EM limits validation"
        }
    };

    const flowStepItems = document.querySelectorAll('.flow-step-item');
    const detailsTitle = document.getElementById('detailsTitle');
    const detailsParagraph = document.getElementById('detailsParagraph');
    const detailsTool = document.getElementById('detailsTool');
    const detailsParams = document.getElementById('detailsParams');

    flowStepItems.forEach(item => {
        item.addEventListener('click', () => {
            // Remove active class from all steps
            flowStepItems.forEach(i => i.classList.remove('active'));
            
            // Add active class to clicked step
            item.classList.add('active');
            
            // Get step key
            const stepKey = item.getAttribute('data-step');
            const data = stepData[stepKey];
            
            if (data) {
                // Animate change in the info box
                const flowDetailsBox = document.getElementById('flowDetailsBox');
                flowDetailsBox.style.opacity = '0';
                flowDetailsBox.style.transform = 'translateY(10px)';
                
                setTimeout(() => {
                    detailsTitle.textContent = data.title;
                    detailsParagraph.textContent = data.desc;
                    detailsTool.textContent = data.tool;
                    detailsParams.textContent = data.params;
                    
                    flowDetailsBox.style.opacity = '1';
                    flowDetailsBox.style.transform = 'translateY(0)';
                }, 150);
            }
        });
    });

    // 5. Click-to-Copy Utility
    const copyButtons = document.querySelectorAll('.copy-button');
    
    copyButtons.forEach(button => {
        button.addEventListener('click', () => {
            const textToCopy = button.getAttribute('data-copy');
            navigator.clipboard.writeText(textToCopy).then(() => {
                const originalText = button.textContent;
                button.textContent = 'Copied!';
                button.classList.add('copied');
                
                setTimeout(() => {
                    button.textContent = originalText;
                    button.classList.remove('copied');
                }, 2000);
            }).catch(err => {
                console.error('Failed to copy text: ', err);
            });
        });
    });
});
