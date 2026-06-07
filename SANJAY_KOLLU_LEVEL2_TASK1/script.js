var display = document.getElementById("display");

function appendValue(value)
{
    display.value = display.value + value;
}

function clearDisplay()
{
    display.value = "";
}

function deleteLast()
{
    var text = display.value;
    display.value = text.substring(0, text.length - 1);
}

function calculate()
{
    if(display.value == "")
    {
        alert("Enter a value");
    }
    else
    {
        display.value = eval(display.value);
    }
}