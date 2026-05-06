let Reading = 0
basic.forever(function on_forever() {
    
    Reading = pins.analogReadPin(AnalogPin.P0)
    led.plotBarGraph(Reading, 1023, true)
    if (input.buttonIsPressed(Button.A)) {
        basic.showNumber(Reading)
    }
    
})
