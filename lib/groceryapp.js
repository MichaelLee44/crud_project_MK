categories = 
[
    "Dairy",
    "Bakery",
    "Frozen",
    "Meat",
    "Vegetarian",
    "Breakfast"
];

groceryList = 
[
    {
        name: "2% Milk",
        category: categories[0],
        description: "Contains lactose"
    },
    {
        name: "French Loaf",
        category: categories[1],
        description: "Need this for garlic bread"
    },
    {
        name: "DiGiorno Limited Time Thanksgiving Pizza",
        category: categories[2],
        description: "This sounds like something fun but I am not sure I will like it"
    },
    {
        name: "Eggs",
        category: categories[1],
        description: "Need this to make cookies"
    },
    {
        name: "Eggo Liege Waffles - Maple Flavor",
        category: categories[5],
        description: "Handheld waffles that you thaw out and eat. Like an unscrustable"
    }
];

const toggleControlPanel = function()
{
   let controlPanel = $("#control-panel");
   let isVisible = controlPanel.css("visibility") == "visible" ? true : false;

   if(isVisible)
   {
    console.log("Hiding Control Panel");
    controlPanel.css("visibility", "hidden");
   } else
   {
    console.log("Showing Control Panel");
    controlPanel.css("visibility", "visible")
   };
};

const showItems = function()
{
    console.log("Showing Current Grocery List");
    let display = $("#output-display")
    let currentItemNum = 1;
    display.empty();
    toggleControlPanel();

    groceryList.forEach((item) =>
    {
        // let currentDisplayItem = display.append("<div></div>");
        let currentDisplayItem = $("<div></div>").appendTo(display);
        console.log(currentDisplayItem);
        currentDisplayItem.css
        ({
            "margin": "5px",
            "background-color": "transparent",
            "color": "#e14a1e",
            "padding": "5px",
            "border-bottom": "1.5px solid #e14a1e"
        });

        let header = currentDisplayItem.append(`<h3>${item["name"]}</h3>`);
        let category = currentDisplayItem.append(`<p>Category: ${item["category"]}</p>`);
        let description = currentDisplayItem.append(`<p>${item["description"]}</p>`);
        currentItemNum++;
    })
};

const createItem = function()
{
    console.log("Entering item creator");
};

//document ready
$(document).ready(
    function()
    {
        console.log("init document");

        $("#controls-toggle").on("click", toggleControlPanel);

        $("#control-panel-exit").on("click", toggleControlPanel);

        $("#show-list-button").on("click", showItems);

        $("#create-button").on("click", createItem);
    }
);