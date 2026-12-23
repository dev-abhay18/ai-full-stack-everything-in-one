function createCounter() {

    let count = 0;

    function increase() {
        count++;
        return count;
    }

    function decrease() {
        count--;
        return count;
    }

    function reset() {
        count = 0;
        return count;
    }

    function getCount() {
        return count;
    }

    return {
        increase,
        decrease,
        reset,
        getCount
    };
}

let counter = createCounter();

let display = document.getElementById("count");

document.getElementById("increase").addEventListener("click", function() {
    counter.increase();
    display.textContent = counter.getCount();
});

document.getElementById("decrease").addEventListener("click", function() {
    counter.decrease();
    display.textContent = counter.getCount();
});

document.getElementById("reset").addEventListener("click", function() {
    counter.reset();
    display.textContent = counter.getCount();
});