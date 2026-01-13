(function () {
    let flowsettingsstored = {};
    let jsPlumbInstance = null;

    function settingsupdate() {
        chrome.storage.sync.get(["flow_options"], (settings) => {
            if (chrome.runtime.lastError) {
                console.error("Error retrieving settings:", chrome.runtime.lastError);
                return;
            }

            console.log("Retrieved settings:", JSON.stringify(settings));

            flowsettingsstored.dark_mode = settings.flow_options?.dark_mode || false;
            flowsettingsstored.straight_lines = false; // override for testing
            flowsettingsstored.slowcurved_lines = true;
            flowsettingsstored.snap_icons_to_grid = true;

            console.log('Flow Settings Stored: ', JSON.stringify(flowsettingsstored));
            runWhenReady();
        });
    }

    function simplifyPaths() {
        let paths = document.querySelectorAll('.jtk-connector > path[fill="none"]');

        if (flowsettingsstored.slowcurved_lines) {
            paths.forEach(path => {
                let width = path.getAttribute('stroke-width');
                if (width === "4") return;

                let d = path.getAttribute("d");
                let points = d.match(/[-+]?\d*\.?\d+/g)?.map(Number);

                if (points && points.length >= 4) {
                    let start = { x: points[0], y: points[1] };
                    let end = { x: points[points.length - 2], y: points[points.length - 1] };
                    let next = { x: points[2], y: points[3] };
                    let prev = { x: points[points.length - 4], y: points[points.length - 3] };

                    let vectorStart = { x: next.x - start.x, y: next.y - start.y };
                    let vectorEnd = { x: end.x - prev.x, y: end.y - prev.y };

                    let magStart = Math.hypot(vectorStart.x, vectorStart.y);
                    let magEnd = Math.hypot(vectorEnd.x, vectorEnd.y);

                    if (magStart > 0) {
                        vectorStart.x /= magStart;
                        vectorStart.y /= magStart;
                    }

                    if (magEnd > 0) {
                        vectorEnd.x /= magEnd;
                        vectorEnd.y /= magEnd;
                    }

                    let controlPoint1 = {
                        x: start.x + vectorStart.x * 50,
                        y: start.y + vectorStart.y * 50
                    };
                    let controlPoint2 = {
                        x: end.x - vectorEnd.x * 50,
                        y: end.y - vectorEnd.y * 50
                    };

                    let newD = `M ${start.x},${start.y} C ${controlPoint1.x},${controlPoint1.y} ${controlPoint2.x},${controlPoint2.y} ${end.x},${end.y}`;

                    if (newD !== d) {
                        path.setAttribute("d", newD);
                        path.setAttribute('stroke-width', 4);
                    }
                }
            });
        }
    }



    function functionOrchestrator() {
        if (flowsettingsstored.straight_lines || flowsettingsstored.slowcurved_lines) {
            simplifyPaths();
        }
    }

    function runWhenReady() {

        const start = () => {
            setInterval(functionOrchestrator, 2000);
        };

        if (document.readyState === "complete" || document.readyState === "interactive") {
            start();
        } else {
            window.addEventListener("load", start);
        }
    }

    settingsupdate();
})();
