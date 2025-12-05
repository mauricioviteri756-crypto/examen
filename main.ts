basic.forever(function () {
	
})
from microbit import *
import random

# Juego: Esquiva los obstáculos
# El jugador es un punto que se mueve a izquierda/derecha
# Objetivo: evitar que los obstáculos que caen te golpeen

player_x = 2
player_y = 4

obstacles = []
score = 0
speed = 700  # ms

while True:
    # --- CONTROLES ---
        if button_a.is_pressed() and player_x > 0:
                player_x -= 1
                    if button_b.is_pressed() and player_x < 4:
                            player_x += 1

                                # --- CREAR OBSTÁCULOS ---
                                    if random.randint(0, 4) == 0:
                                            obstacles.append([random.randint(0, 4), 0])

                                                # --- MOVER OBSTÁCULOS ---
                                                    for o in obstacles:
                                                            o[1] += 1

                                                                # --- COLISIÓN ---
                                                                    for o in obstacles:
                                                                            if o[0] == player_x and o[1] == player_y:
                                                                                        display.show(Image.SKULL)
                                                                                                    sleep(2000)
                                                                                                                reset()

                                                                                                                    # --- LIMPIAR PANTALLA Y DIBUJAR ---
                                                                                                                        display.clear()

                                                                                                                            # Dibujar jugador
                                                                                                                                display.set_pixel(player_x, player_y, 9)

                                                                                                                                    # Dibujar obstáculos
                                                                                                                                        for o in obstacles:
                                                                                                                                                if o[1] <= 4:
                                                                                                                                                            display.set_pixel(o[0], o[1], 5)

                                                                                                                                                                # Eliminar obstáculos fuera de pantalla
                                                                                                                                                                    obstacles = [o for o in obstacles if o[1] <= 4]

                                                                                                                                                                        # --- AUMENTAR DIFICULTAD ---
                                                                                                                                                                            score += 1
                                                                                                                                                                                if score % 50 == 0 and speed > 200:
                                                                                                                                                                                        speed -= 50

                                                                                                                                                                                            sleep(speed)
                                                                                                                                                                                            