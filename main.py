Reading = 0

def on_forever():
    global Reading
    Reading = pins.analog_read_pin(AnalogPin.P0)
    led.plot_bar_graph(Reading, 1023, True)
    if input.button_is_pressed(Button.A):
        basic.show_number(Reading)
basic.forever(on_forever)
