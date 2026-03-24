input.onButtonPressed(Button.A, function () {
    basic.showLeds(`
        # # . # #
        # # . # #
        . . # . .
        . . # . .
        . . # . .
        `)
})
input.onButtonPressed(Button.AB, function () {
    basic.showString("--------------------------------------------___-_-------____________________________")
})
input.onButtonPressed(Button.B, function () {
    basic.showLeds(`
        . # . # .
        # # # # #
        # # # # #
        . # # # .
        . . # . .
        `)
})
basic.forever(function () {
    basic.showArrow(ArrowNames.North)
})
