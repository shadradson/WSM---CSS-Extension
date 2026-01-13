// Load default settings from options.json
async function loadDefaults() {
    try {
        const response = await fetch(chrome.runtime.getURL("options.json"));
        return await response.json();
    } catch (error) {
        console.error("Failed to load default options:", error);
        return {};
    }
}

// Load settings from storage or use defaults
async function loadSettings() {
    const defaults = await loadDefaults();

    chrome.storage.sync.get(null, (items) => {
        const settings = items.flow_options ? items : defaults;

        // Flow Options
        document.getElementById("straight_lines").checked = settings.flow_options.straight_lines;
        document.getElementById("dark_mode").checked = settings.flow_options.dark_mode;
        document.getElementById("line_thickness").value = settings.flow_options.line_thickness;

        // One Setup Options
        document.getElementById("fast_buttons").checked = settings.one_setup_options.fast_buttons;
        updateFastButtonsList(settings.one_setup_options.fast_buttons_options);
    });
}

// Save settings to storage
document.getElementById("save").addEventListener("click", () => {

    //Get Values From Form Fields
    const flowPathLineStyle = document.getElementById('flow_path_line_style');
    const selectedValues = {};
    // Iterate through all radio groups
    const radioGroups = Array.from(flowPathLineStyle.querySelectorAll('input[type="radio"]'))
        .reduce((groups, radio) => {
            groups[radio.name] = groups[radio.name] || [];
            groups[radio.name].push(radio);
            return groups;
        }, {}
    );

    console.log(JSON.stringify(radioGroups));
   for (const groupName in radioGroups) {
     const radioButtons = radioGroups[groupName];
     const checkedRadio = radioButtons.find(radio => radio.checked);
     selectedValues[groupName] = checkedRadio ? checkedRadio.value : null;
   }
   console.log(JSON.stringify(selectedValues));

    const updatedSettings = {
        flow_options: {
            line_mode: selectedValues,
            dark_mode: document.getElementById("dark_mode").checked,
            line_thickness: document.getElementById("line_thickness").value
        },
        one_setup_options: {
            fast_buttons: document.getElementById("fast_buttons").checked,
            fast_buttons_options: getFastButtonsFromList()
        }
    };

    chrome.storage.sync.set(updatedSettings, () => {
        alert("Settings saved!");
    });
});

// Helper: Display Fast Buttons List
function updateFastButtonsList(buttons) {
    const list = document.getElementById("fast_buttons_list");
    list.innerHTML = "";

    buttons.forEach((btn) => {
        const li = document.createElement("li");
        li.innerText = `${btn.order}. ${btn.label} (${btn.url})`;
        list.appendChild(li);
    });
}

// Helper: Get Fast Buttons from UI (Modify this if you want user input fields)
function getFastButtonsFromList() {
    return [
        { order: 1, label: "Flows", url: "/setup/flows" },
        { order: 2, label: "Profiles", url: "/setup/profiles" }
    ]; // Example: Hardcoded; Modify this to get user input dynamically
}

// Load settings when the page loads
document.addEventListener("DOMContentLoaded", loadSettings);
